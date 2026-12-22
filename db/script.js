const { Client } = require("pg");

const SQL =
  "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY, title VARCHAR(30), description VARCHAR(255), price NUMERIC(6,2), quantity INTEGER, brandid INTEGER); CREATE TABLE IF NOT EXISTS brand (id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY, brand VARCHAR(30));";

async function main() {
  const client = new Client(
    process.env.DATABASE_PUBLIC_URL
      ? {
          connectionString: process.env.DATABASE_PUBLIC_URL,
          ssl: { rejectUnauthorized: false },
        }
      : {
          host: process.env.PGHOST,
          user: process.env.PGUSER,
          database: process.env.PGDATABASE,
          password: process.env.PGPASSWORD,
          port: process.env.PGPORT,
        },
  );
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main().catch((err) => {
  console.log(err);
});
