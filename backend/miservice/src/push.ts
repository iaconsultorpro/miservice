// Web Push (RFC 8030 + RFC 8291 + RFC 8188 aes128gcm) sobre WebCrypto.
// Sin dependencias: funciona en Cloudflare Workers y en Node 20+.

export type PushKeys = { p256dh: string; auth: string }
export type PushSub = { endpoint: string; keys: PushKeys }

export type PushEnv = {
  VAPID_PUBLIC_KEY?: string
  VAPID_PRIVATE_KEY?: string
  VAPID_SUBJECT?: string
}

const te = new TextEncoder()

export function b64urlToBytes(input: string): Uint8Array {
  const b64 = input.replace(/-/g, '+').replace(/_/g, '/')
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : ''
  const bin = atob(b64 + pad)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

export function bytesToB64url(bytes: Uint8Array): string {
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0)
  const out = new Uint8Array(total)
  let at = 0
  for (const p of parts) {
    out.set(p, at)
    at += p.length
  }
  return out
}

async function hkdf(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, length: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8)
  return new Uint8Array(bits)
}

// Cifra el cuerpo según RFC 8291 (una sola "record", padding mínimo).
export async function encryptPayload(sub: PushSub, plaintext: string): Promise<Uint8Array> {
  const clientPub = b64urlToBytes(sub.keys.p256dh)
  const authSecret = b64urlToBytes(sub.keys.auth)
  const payload = te.encode(plaintext)

  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])
  const ephPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey))
  const clientKey = await crypto.subtle.importKey(
    'raw', clientPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []
  )
  const shared = new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'ECDH', public: clientKey }, eph.privateKey, 256)
  )

  const keyInfo = concat(te.encode('WebPush: info\0'), clientPub, ephPub)
  const ikm = await hkdf(authSecret, shared, keyInfo, 32)

  const salt = crypto.getRandomValues(new Uint8Array(16))
  const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16)
  const nonce = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12)

  // Delimitador de último registro (0x02) + padding mínimo.
  const padded = concat(payload, new Uint8Array([0x02]))

  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt'])
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, padded)
  )

  const rs = new Uint8Array(4)
  new DataView(rs.buffer).setUint32(0, 4096)
  const header = concat(salt, rs, new Uint8Array([65]), ephPub)
  return concat(header, cipher)
}

// JWT VAPID (ES256) para autorizar el POST al endpoint push.
export async function vapidAuthorization(endpoint: string, env: PushEnv): Promise<string> {
  const pub = env.VAPID_PUBLIC_KEY
  const priv = env.VAPID_PRIVATE_KEY
  if (!pub || !priv) throw new Error('VAPID no configurado')

  const pubRaw = b64urlToBytes(pub)
  const jwk: JsonWebKey = {
    kty: 'EC',
    crv: 'P-256',
    d: priv,
    x: bytesToB64url(pubRaw.slice(1, 33)),
    y: bytesToB64url(pubRaw.slice(33, 65)),
    ext: true,
  }
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])

  const aud = new URL(endpoint).origin
  const header = bytesToB64url(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })))
  const claims = bytesToB64url(
    te.encode(JSON.stringify({
      aud,
      exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60,
      sub: env.VAPID_SUBJECT || 'mailto:contacto@miservice.app',
    }))
  )
  const unsigned = `${header}.${claims}`
  // WebCrypto devuelve la firma en formato raw (r||s), que es lo que exige JWS.
  const sig = new Uint8Array(
    await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, te.encode(unsigned))
  )
  return `vapid t=${unsigned}.${bytesToB64url(sig)}, k=${pub}`
}

export type PushPayload = {
  title: string
  body: string
  url?: string
  tag?: string
}

export type PushResult = { ok: boolean; status: number; expired: boolean; error?: string }

export async function sendPush(env: PushEnv, sub: PushSub, payload: PushPayload): Promise<PushResult> {
  try {
    const body = await encryptPayload(sub, JSON.stringify(payload))
    const authorization = await vapidAuthorization(sub.endpoint, env)
    const res = await fetch(sub.endpoint, {
      method: 'POST',
      headers: {
        Authorization: authorization,
        'Content-Encoding': 'aes128gcm',
        'Content-Type': 'application/octet-stream',
        TTL: '86400',
        Urgency: 'normal',
      },
      body,
    })
    if (res.status === 404 || res.status === 410) return { ok: false, status: res.status, expired: true }
    if (!res.ok) return { ok: false, status: res.status, expired: false, error: (await res.text()).slice(0, 300) }
    return { ok: true, status: res.status, expired: false }
  } catch (e: any) {
    return { ok: false, status: 0, expired: false, error: String(e?.message || e) }
  }
}
