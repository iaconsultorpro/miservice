-- Esquema real de MiService (alineado con la base D1 en producción).
-- Se puede aplicar varias veces sin romper: usa IF NOT EXISTS.

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, -- UUID o el ID del proveedor de auth
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    tel TEXT,
    access_code TEXT UNIQUE, -- Código validado manualmente para acceso
    is_active BOOLEAN DEFAULT FALSE,
    password_hash TEXT, -- pbkdf2$sha256$<iteraciones>$<salt b64>$<hash b64>
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Bases creadas antes de la auth propia: agregar la columna sin recrear la tabla.
-- ALTER TABLE users ADD COLUMN password_hash TEXT;

CREATE TABLE IF NOT EXISTS vehicles (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    brand TEXT NOT NULL,
    model TEXT NOT NULL,
    year INTEGER,
    category TEXT NOT NULL, -- Auto, Camioneta, Camión, Moto, etc.
    plate TEXT,
    current_km INTEGER DEFAULT 0,
    is_demo BOOLEAN DEFAULT FALSE,
    avg_daily_km INTEGER DEFAULT 0,
    last_km_update DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS maintenances (
    id TEXT PRIMARY KEY,
    vehicle_id TEXT NOT NULL,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    km_at_service INTEGER NOT NULL,
    description TEXT,
    total_cost DECIMAL(10,2),
    receipt_url TEXT, -- Link a R2 o /api/receipts/:id
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

CREATE TABLE IF NOT EXISTS parts (
    id TEXT PRIMARY KEY,
    maintenance_id TEXT NOT NULL,
    name TEXT NOT NULL,
    cost DECIMAL(10,2),
    purchase_link TEXT,
    replacement_km_interval INTEGER, -- Para notificaciones anticipadas
    expiration_date DATETIME,
    observations TEXT,
    part_type TEXT,
    brand TEXT,
    model TEXT,
    purchase_store TEXT,
    purchase_receipt_url TEXT,
    FOREIGN KEY (maintenance_id) REFERENCES maintenances(id)
);

CREATE TABLE IF NOT EXISTS mileage_logs (
    id TEXT PRIMARY KEY,
    vehicle_id TEXT,
    km_added INTEGER,
    log_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

CREATE TABLE IF NOT EXISTS memberships (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'pending',
    plan TEXT,
    method TEXT,
    reference TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    approved_at DATETIME,
    trial_ends_at DATETIME
);

CREATE TABLE IF NOT EXISTS receipts (
    id TEXT PRIMARY KEY,
    vehicle_id TEXT,
    mime TEXT,
    data TEXT,
    created_at TEXT
);

-- Suscripciones de Web Push (una por dispositivo).
CREATE TABLE IF NOT EXISTS push_subscriptions (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    endpoint TEXT NOT NULL UNIQUE,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_sent_on TEXT
);

CREATE INDEX IF NOT EXISTS idx_push_subs_user ON push_subscriptions(user_email);
