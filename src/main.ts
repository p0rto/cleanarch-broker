import express, { Request, Response } from "express";
import pgp from "pg-promise";
import { validateCpf } from "./validateCpf";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

async function main() {
  const app = express();
  app.use(express.json());
  const connection = pgp()("postgres://postgres:123456@localhost:5432/app");

  app.post("/signup", async (req: Request, res: Response) => {
    const accountId = crypto.randomUUID();

    const { name, email, document, password } = req.body;

    if (name.trim().split(/\s+/).length < 2) {
      throw new Error("Informe nome e sobrenome.");
    }

    const [existentAccount] = await connection.query(
      "select * from cabroker.account where email = $1",
      [email]
    );

    if (!isEmailValid(email) || existentAccount) {
      throw new Error("Informe um e-mail válido.");
    }

    if (!validateCpf(document)) {
      throw new Error("CPF inválido.");
    }

    if (!isPasswordValid(password)) {
      throw new Error("Senha inválida.");
    }

    const account = {
      accountId,
      name,
      email,
      document,
      password,
    };
    await connection.query(
      "insert into cabroker.account (account_id, name, email, document, password) values ($1, $2, $3, $4, $5)",
      [
        account.accountId,
        account.name,
        account.email,
        account.document,
        account.password,
      ]
    );
    res.json({
      accountId,
    });
  });

  app.get("/accounts/:accountId", async (req: Request, res: Response) => {
    const [account] = await connection.query(
      "select * from cabroker.account where account_id = $1",
      [req.params.accountId]
    );
    res.json(account);
  });

  app.listen(3000);
}

function isEmailValid(email: string): boolean {
  return emailRegex.test(email);
}

function isPasswordValid(password: string): boolean {
  return passwordRegex.test(password);
}

main();
