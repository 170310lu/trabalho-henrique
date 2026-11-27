process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-with-sufficient-length';

jest.mock('../src/repositories/userRepository', () => require('./helpers/userRepositoryMock'));
jest.mock('../src/repositories/taskRepository', () => require('./helpers/taskRepositoryMock'));

const request = require('supertest');
const app = require('../src/app');
const users = require('./helpers/userRepositoryMock');
const tasks = require('./helpers/taskRepositoryMock');

let token;

beforeAll(() => {
  users.reset();
  tasks.reset();
});

describe('API de autenticação e tarefas', () => {
  test('valida campos obrigatórios no cadastro', async () => {
    const response = await request(app).post('/api/auth/register').send({ name: 'A', email: 'inválido', password: '123' });
    expect(response.status).toBe(400);
    expect(response.body.details).toBeDefined();
  });

  test('cadastra usuário, impede duplicidade e autentica credenciais', async () => {
    const registration = await request(app).post('/api/auth/register').send({
      name: 'Pessoa Teste', email: 'teste@example.com', password: 'senha-segura-123',
    });
    expect(registration.status).toBe(201);
    expect(registration.body.user.email).toBe('teste@example.com');
    expect(registration.body.user.passwordHash).toBeUndefined();

    const duplicate = await request(app).post('/api/auth/register').send({
      name: 'Pessoa Teste', email: 'teste@example.com', password: 'senha-segura-123',
    });
    expect(duplicate.status).toBe(409);

    const invalidLogin = await request(app).post('/api/auth/login').send({ email: 'teste@example.com', password: 'errada' });
    expect(invalidLogin.status).toBe(401);

    const login = await request(app).post('/api/auth/login').send({ email: 'teste@example.com', password: 'senha-segura-123' });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeTruthy();
    token = login.body.token;
  });

  test('bloqueia ausência de token e executa CRUD protegido', async () => {
    const unauthorized = await request(app).get('/api/tasks');
    expect(unauthorized.status).toBe(401);

    const created = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({
      title: 'Preparar demonstração', description: 'Exercitar a API',
    });
    expect(created.status).toBe(201);
    const id = created.body.data.id;

    const listed = await request(app).get('/api/tasks').set('Authorization', `Bearer ${token}`);
    expect(listed.status).toBe(200);
    expect(listed.body.data).toHaveLength(1);

    const fetched = await request(app).get(`/api/tasks/${id}`).set('Authorization', `Bearer ${token}`);
    expect(fetched.status).toBe(200);
    expect(fetched.body.data.title).toBe('Preparar demonstração');

    const updated = await request(app).put(`/api/tasks/${id}`).set('Authorization', `Bearer ${token}`).send({ status: 'completed' });
    expect(updated.status).toBe(200);
    expect(updated.body.data.status).toBe('completed');

    const invalidToken = await request(app).get('/api/tasks').set('Authorization', 'Bearer token-invalido');
    expect(invalidToken.status).toBe(401);

    const removed = await request(app).delete(`/api/tasks/${id}`).set('Authorization', `Bearer ${token}`);
    expect(removed.status).toBe(204);
    const missing = await request(app).get(`/api/tasks/${id}`).set('Authorization', `Bearer ${token}`);
    expect(missing.status).toBe(404);
  });
});
