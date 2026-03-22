import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.AUTH_TOKEN,
});

export default async function handler(req, res) {

  const result = await db.execute("SELECT id, usuario, nivel FROM usuarios");

  res.status(200).json(result.rows);
}