import pg from 'pg';

// With DATABASE_URL (set by Replit's database) entries are stored in PostgreSQL.
// Without it, development keeps them in memory; production refuses to start.
export async function createStore(url, { production = false } = {}) {
  if (!url) {
    if (production) {
      throw new Error('DATABASE_URL is not set. Add a PostgreSQL database in Replit first.');
    }
    console.warn('DATABASE_URL is not set: submissions are kept in memory and lost on restart.');
    const rows = [];
    return { save: async (entry) => void rows.push(entry) };
  }

  const pool = new pg.Pool({ connectionString: url });
  pool.on('error', (err) => console.error('Database connection error:', err.message));
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  return {
    async save({ name, email, phone, message }) {
      await pool.query(
        'INSERT INTO contacts (name, email, phone, message) VALUES ($1, $2, $3, $4)',
        [name, email, phone || null, message],
      );
    },
    close: () => pool.end(),
  };
}
