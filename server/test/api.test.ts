import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

process.env.JWT_SECRET = 'test-secret-with-at-least-thirty-two-characters';
process.env.NODE_ENV = 'test';

const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());
const { default: app } = await import('../src/app.ts');

beforeEach(async () => {
  await mongoose.connection.dropDatabase();
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test('registers users, authenticates with a cookie, and rejects invalid credentials', async () => {
  const agent = request.agent(app);
  const registration = await agent.post('/api/auth/register').send({
    name: 'Test User',
    email: 'TEST@example.com',
    password: 'a-safe-password',
  });

  assert.equal(registration.status, 201);
  assert.equal(registration.body.user.email, 'test@example.com');
  assert.match(registration.headers['set-cookie'][0], /HttpOnly/i);

  const invalidLogin = await request(app).post('/api/auth/login').send({
    email: 'test@example.com',
    password: 'wrong-password',
  });
  assert.equal(invalidLogin.status, 401);

  const session = await agent.get('/api/auth/me');
  assert.equal(session.status, 200);
  assert.equal(session.body.user.name, 'Test User');
});

test('validates, scopes, updates, and deletes transactions for the authenticated user', async () => {
  const owner = request.agent(app);
  await owner.post('/api/auth/register').send({
    name: 'Owner',
    email: 'owner@example.com',
    password: 'a-safe-password',
  }).expect(201);

  const invalid = await owner.post('/api/transactions').send({
    date: '2026-02-31',
    amount: -2,
    category: '',
    type: 'expense',
  });
  assert.equal(invalid.status, 400);

  const created = await owner.post('/api/transactions').send({
    date: '2026-12-24',
    amount: 125.5,
    category: 'Food',
    description: 'Lunch',
    type: 'expense',
  }).expect(201);
  const id = created.body.transaction.id as string;

  const stranger = request.agent(app);
  await stranger.post('/api/auth/register').send({
    name: 'Stranger',
    email: 'stranger@example.com',
    password: 'another-safe-password',
  }).expect(201);
  assert.deepEqual((await stranger.get('/api/transactions').expect(200)).body.transactions, []);
  await stranger.delete(`/api/transactions/${id}`).expect(404);

  const updated = await owner.put(`/api/transactions/${id}`).send({
    date: '2026-12-23',
    amount: 200,
    category: 'Shopping',
    description: 'Updated',
    type: 'expense',
  }).expect(200);
  assert.equal(updated.body.transaction.amount, 200);

  await owner.delete(`/api/transactions/${id}`).expect(204);
  assert.deepEqual((await owner.get('/api/transactions').expect(200)).body.transactions, []);
});

test('requires a valid session for transaction routes', async () => {
  await request(app).get('/api/transactions').expect(401);
});
