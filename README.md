# TaskFlow — AV1 Backend + AV2 Frontend

Aplicação de tarefas com API REST MVC em Node.js/Express, Prisma e MySQL/MariaDB (XAMPP), mais frontend React/Vite. Inclui cadastro/login com JWT e CRUD de tarefas persistido no banco.

## Estrutura do repositório

- `backend/`: API, schema Prisma, testes e scripts do banco.
- `frontend/`: aplicação React, componentes, estilos e integração HTTP.

## Requisitos

- Node.js 18+ e npm.
- XAMPP com o serviço MySQL/MariaDB iniciado.

## Preparar o banco e backend

1. Inicie **MySQL** no XAMPP Control Panel. Confira a porta, normalmente `3306`.
2. No phpMyAdmin (`http://localhost/phpmyadmin`), abra a aba **SQL** e execute `backend/database/xampp-setup.sql`. O script cria o banco `av1_backend`, as tabelas `users` e `tasks` e o relacionamento.

   Alternativamente, crie somente o banco pela aba SQL:

   ```sql
   CREATE DATABASE av1_backend CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. Entre em `backend/` e instale as dependências com `npm install`.
4. Copie `backend/.env.example` para `backend/.env`. O padrão usa `root` sem senha: `mysql://root:@127.0.0.1:3306/av1_backend`. Ajuste usuário/senha/porta conforme o XAMPP local.
5. Troque `JWT_SECRET` por uma chave aleatória forte; nunca publique `backend/.env`.
6. Rode `npm run db:generate` e `npm run db:push` para gerar Prisma Client e criar/atualizar as tabelas.
7. Inicie com `npm run dev`. A API ficará em `http://localhost:3000`.

O banco precisa existir antes de executar `db:push`. O arquivo `backend/database/xampp-setup.sql` pode criar o banco e as tabelas pelo phpMyAdmin; alternativamente, crie o banco vazio e deixe `npm run db:push` gerar as tabelas pelo Prisma. Para explorar seus dados, use phpMyAdmin ou `npm run db:studio` dentro de `backend/`. Codifique caracteres especiais da senha na `DATABASE_URL` (por exemplo, `@` vira `%40`).

## Executar frontend

Em outro terminal, na pasta `frontend/`:

1. `npm install`.
2. Copie `frontend/.env.example` para `frontend/.env`. O padrão é `VITE_API_URL=http://localhost:3000/api`.
3. `npm run dev` e abra `http://localhost:5173`.

Mantenha o backend e o frontend executando ao mesmo tempo. O React persiste token/sessão no `localStorage`, usa o Bearer JWT nas rotas privadas e encerra a sessão quando o usuário sai ou o token expira. Para build: execute `npm run build` em `frontend/`.

## API

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| GET | `/api/health` | Público | Saúde da API |
| POST | `/api/auth/register` | Público | Cadastro; senha com pelo menos 8 caracteres |
| POST | `/api/auth/login` | Público | Login e emissão do JWT |
| GET | `/api/tasks` | JWT | Listar tarefas do usuário |
| POST | `/api/tasks` | JWT | Criar tarefa |
| GET | `/api/tasks/:id` | JWT | Consultar tarefa própria |
| PUT | `/api/tasks/:id` | JWT | Atualizar tarefa própria |
| DELETE | `/api/tasks/:id` | JWT | Excluir tarefa própria |

Envie `Authorization: Bearer <token>` para `/api/tasks`. Campos: `title` (obrigatório na criação, até 150 caracteres), `description` (opcional, até 2000 caracteres), `status` (`pending`, `in_progress` ou `completed`).

## Testes e comandos do backend

Execute na pasta `backend/`:

- `npm test`: testes HTTP com repositórios simulados, não precisa de XAMPP.
- `npm run db:generate`: gerar Prisma Client.
- `npm run db:push`: sincronizar schema com o banco selecionado.
- `npm run db:studio`: abrir Prisma Studio.
- `npm run db:reset`: apagar tarefas e usuários do banco. **Comando destrutivo.**

## Demonstração AV2

1. Cadastre uma conta e demonstre tentativa de login com credenciais inválidas.
2. Entre, crie uma tarefa e confira que aparece na lista e no phpMyAdmin.
3. Edite título/descrição/status e exclua a tarefa pela interface.
4. Demonstre mensagem de falha parando temporariamente o backend; teste também campos inválidos e sessão expirada.
5. Explique o uso de componentes `AuthScreen`, `TaskForm`, `TaskList` e `TaskItem`; estados controlam formulário, sessão, registros, carregamento e mensagens. Eventos de submit/clique chamam as funções HTTP de `frontend/src/api.js`.

## Segurança

Senhas são armazenadas com hash bcrypt e nunca retornadas. JWT usa `JWT_SECRET` e expira conforme `JWT_EXPIRES_IN` (padrão `1h`). Não versionar arquivos `.env` nem credenciais reais. Para produção, use HTTPS, CORS restrito e migrações Prisma controladas.
