const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

describe('Auth Endpoints', () => {
  beforeAll(async () => {
    await connect();
  });

  afterAll(async () => {
    await close();
  });

  afterEach(async () => {
    await clear();
  });

  describe('POST /auth/signup', () => {
    it('POST /auth/signup with valid data → 201', async () => {
      const res = await request(app)
        .post('/auth/signup')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          password: 'password123'
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('message', 'Account created successfully');
      expect(res.body).toHaveProperty('token');
      expect(res.body.user).toEqual({
        id: expect.any(String),
        name: 'Jane Doe',
        email: 'jane@example.com'
      });
      expect(res.body.user).not.toHaveProperty('password');
    });

    it('POST /auth/signup with duplicate email → 409', async () => {
      await request(app)
        .post('/auth/signup')
        .send({
          name: 'Jane Doe',
          email: 'jane@example.com',
          password: 'password123'
        });

      const res = await request(app)
        .post('/auth/signup')
        .send({
          name: 'Jane Doe 2',
          email: 'jane@example.com',
          password: 'password456'
        });

      expect(res.status).toBe(409);
      expect(res.body).toHaveProperty('error', 'Email already in use');
    });

    it('POST /auth/signup with missing name → 400', async () => {
      const res = await request(app)
        .post('/auth/signup')
        .send({
          email: 'jane@example.com',
          password: 'password123'
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body).toHaveProperty('details');
      expect(Array.isArray(res.body.details)).toBe(true);
    });

    it('POST /auth/signup with invalid email → 400', async () => {
      const res = await request(app)
        .post('/auth/signup')
        .send({
          name: 'Jane Doe',
          email: 'invalid-email-string',
          password: 'password123'
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body).toHaveProperty('details');
      expect(Array.isArray(res.body.details)).toBe(true);
    });
  });

  describe('POST /auth/login', () => {
    beforeEach(async () => {
      await request(app)
        .post('/auth/signup')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123'
        });
    });

    it('POST /auth/login with valid credentials → 200 + token', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({
          email: 'john@example.com',
          password: 'password123'
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user).toEqual({
        id: expect.any(String),
        name: 'John Doe',
        email: 'john@example.com'
      });
      expect(res.body.user).not.toHaveProperty('password');
    });

    it('POST /auth/login with wrong password → 401', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({
          email: 'john@example.com',
          password: 'wrongpassword'
        });

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty('error', 'Invalid email or password');
    });

    it('POST /auth/login with non-existent email → 401', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({
          email: 'doesnotexist@example.com',
          password: 'password123'
        });

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty('error', 'Invalid email or password');
    });
  });
});
