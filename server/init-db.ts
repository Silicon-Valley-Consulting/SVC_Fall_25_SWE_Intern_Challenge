// import { Client } from "pg";

// async function main() {
//   const dbUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5433/fairdatause_test";
//   console.log("[init-db] Connecting to", dbUrl);
//   const client = new Client({ connectionString: dbUrl });
//   await client.connect();

//   await client.query(`
//     CREATE TABLE IF NOT EXISTS users (
//       id SERIAL PRIMARY KEY,
//       email TEXT NOT NULL,
//       phone TEXT NOT NULL,
//       reddit_username TEXT,
//       twitter_username TEXT,
//       youtube_username TEXT,
//       facebook_username TEXT,
//       created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
//     );
//   `);

//   await client.query(`
//     CREATE TABLE IF NOT EXISTS contractor_requests (
//       id SERIAL PRIMARY KEY,
//       user_id INTEGER REFERENCES users(id),
//       company_slug TEXT NOT NULL,
//       company_name TEXT NOT NULL,
//       message TEXT,
//       status TEXT DEFAULT 'pending',
//       created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
//     );
//   `);

//   console.log("[init-db] Schema created (or already exists).");
//   await client.end();
// }

// main().catch(err => {
//   console.error("[init-db] Error:", err);
//   process.exit(1);
// });
import pg from "pg";

const client = new pg.Client({
  connectionString:
    process.env.TEST_DATABASE_URL ||
    "postgres://postgres:postgres@localhost:5433/fairdatause_test",
});

async function init() {
  console.log("[init-db] Connecting to database...");
  await client.connect();

  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS contractor_requests (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      company_name TEXT NOT NULL,
      company_slug TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  console.log("[init-db] Tables created successfully.");
  await client.end();
}

init().catch((err) => {
  console.error("[init-db] Error:", err);
  process.exit(1);
});
