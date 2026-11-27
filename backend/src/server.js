require('dotenv').config();
const app = require('./app');
const prisma = require('./config/database');

const port = Number(process.env.PORT) || 3000;

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('Defina JWT_SECRET no arquivo .env antes de iniciar.');
  await prisma.$connect();
  app.listen(port, () => console.log(`API disponível em http://localhost:${port}`));
}

start().catch((error) => {
  console.error('Não foi possível iniciar a API:', error.message);
  process.exit(1);
});
