// Uso: npm run criar-usuario -- email@exemplo.com
import { createInterface } from 'node:readline/promises';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../generated/prisma/client.js';

const MIN_SENHA = 12;

const email = process.argv[2]?.toLowerCase();
if (!email?.includes('@')) {
  console.error('Uso: npm run criar-usuario -- email@exemplo.com');
  process.exit(1);
}

// shortcut: a senha aparece na tela enquanto é digitada; trocar por prompt sem eco se isso incomodar.
const rl = createInterface({ input: process.stdin, output: process.stdout });
const senha = await rl.question(`Senha (mín. ${MIN_SENHA} caracteres): `);
rl.close();
if (senha.length < MIN_SENHA) {
  console.error(`A senha precisa ter pelo menos ${MIN_SENHA} caracteres.`);
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaMariaDb(process.env.DATABASE_URL!) });
try {
  await prisma.usuario.create({ data: { email, senhaHash: await bcrypt.hash(senha, 12) } });
  console.log(`Usuário ${email} criado.`);
} finally {
  await prisma.$disconnect();
}
