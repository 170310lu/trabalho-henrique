require('dotenv').config();
const prisma = require('../src/config/database');

(async () => {
  try {
    await prisma.$connect();
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
    console.log('Dados removidos do banco configurado.');
  } catch (error) {
    console.error('Falha ao recriar o banco:', error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
})();
