const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

describe('Peer Support Endpoints', () => {
  let tokenUser;
  const userName = 'Alice Wonder';
  const userEmail = 'alice.wonder@example.com';

  beforeAll(async () => {
    await connect();
  });

  afterAll(async () => {
    await close();
  });

  beforeEach(async () => {
    await clear();

    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: userName,
        email: userEmail,
        password: 'password123'
      });
    tokenUser = res.body.token;
  });

  describe('POST /peer-support/connect', () => {
    it('POST /peer-support/connect → 200 with anonymousAlias', async () => {
      const res = await request(app)
        .post('/peer-support/connect')
        .set('Authorization', `Bearer ${tokenUser}`)
        .send({
          message: 'Looking to connect with someone about dealing with exams.'
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('message', 'Connection initiated');
      expect(res.body).toHaveProperty('status', 'pending');
      expect(res.body).toHaveProperty('anonymousAlias');
      expect(typeof res.body.anonymousAlias).toBe('string');
      expect(res.body.anonymousAlias.startsWith('AnonymousUser_')).toBe(true);
    });

    it('anonymousAlias does not contain user\'s real name or email', async () => {
      const res = await request(app)
        .post('/peer-support/connect')
        .set('Authorization', `Bearer ${tokenUser}`)
        .send({
          message: 'Hello world'
        });

      expect(res.status).toBe(200);
      const alias = res.body.anonymousAlias.toLowerCase();
      expect(alias).not.toContain('alice');
      expect(alias).not.toContain('wonder');
      expect(alias).not.toContain('example');
    });
  });
});
