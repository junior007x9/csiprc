import { createClient } from "@libsql/client";
import bcrypt from "bcrypt";

const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.AUTH_TOKEN,
});

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }

  try {
    const { usuario, senha, nivel } = req.body;

    const hash = await bcrypt.hash(senha, 10);

    await db.execute({
      sql: "INSERT INTO usuarios (usuario, senha, nivel) VALUES (?, ?, ?)",
      args: [usuario, hash, nivel],
    });

    res.status(200).json({ sucesso: true });

  } catch {
    res.status(500).json({ erro: "Erro ao cadastrar" });
  }
}