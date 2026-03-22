import { createClient } from "@libsql/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.AUTH_TOKEN,
});

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }

  try {
    const { usuario, senha } = req.body;

    // 🔎 BUSCAR USUÁRIO
    const result = await db.execute({
      sql: "SELECT * FROM usuarios WHERE usuario = ?",
      args: [usuario],
    });

    const user = result.rows[0];

    if (!user) {
      return res.status(400).json({ erro: "Usuário não encontrado" });
    }

    // 🔐 VALIDAR SENHA
    const senhaValida = await bcrypt.compare(senha, user.senha);

    if (!senhaValida) {
      return res.status(400).json({ erro: "Senha inválida" });
    }

    // 🎯 TOKEN COM NÍVEL
    const token = jwt.sign(
      {
        usuario: user.usuario,
        nivel: user.nivel   // 👈 AQUI ESTÁ O NÍVEL
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    // ✅ RETORNO
    return res.status(200).json({
      token,
      usuario: user.usuario,
      nivel: user.nivel
    });

  } catch (error) {
    return res.status(500).json({ erro: "Erro no servidor" });
  }
}