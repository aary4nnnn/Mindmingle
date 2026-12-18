const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

describe('Mood Endpoints', () => {
  let tokenUser1;
  let tokenUser2;

  beforeAll(async () => {
    await connect();
  });

  afterAll(async () => {
    await close();
  });

  beforeEach(async () => {
    await clear();

    const res1 = await request(app)
      .post('/auth/signup')
      .send({
        name: 'User One',
        email: 'user1@example.com',
        password: 'password123'
      });
    tokenUser1 = res1.body.token;

    const res2 = await request(app)
      .post('/auth/signup')
      .send({
        name: 'User Two',
        email: 'user2@example.com',
        password: 'password123'
      });
    tokenUser2 = res2.body.token;
  });

  describe('POST /mood-tracking', () => {
    it('POST /mood-tracking authenticated → 201', async () => {
      const res = await request(app)
        .post('/mood-tracking')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({
          mood: 'Happy',
          notes: 'Feeling great today!'
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('message', 'Mood recorded successfully');
      expect(res.body.entry).toEqual({
        id: expect.any(String),
        mood: 'Happy',
        notes: 'Feeling great today!',
        date: expect.any(String)
      });
    });

    it('POST /mood-tracking unauthenticated → 401', async () => {
      const res = await request(app)
        .post('/mood-tracking')
        .send({
          mood: 'Happy',
          notes: 'No token here'
        });

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /mood-history', () => {
    it('GET /mood-history authenticated → 200', async () => {
      await request(app)
        .post('/mood-tracking')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({ mood: 'Calm', notes: 'Peaceful afternoon' });

      const res = await request(app)
        .get('/mood-history')
        .set('Authorization', `Bearer ${tokenUser1}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('entries');
      expect(Array.isArray(res.body.entries)).toBe(true);
      expect(res.body.entries.length).toBe(1);
      expect(res.body.entries[0]).toEqual({
        id: expect.any(String),
        mood: 'Calm',
        notes: 'Peaceful afternoon',
        date: expect.any(String)
      });
    });

    it('GET /mood-history returns only user\'s own entries', async () => {
      await request(app)
        .post('/mood-tracking')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({ mood: 'Happy', notes: 'User 1 entry' });

      await request(app)
        .post('/mood-tracking')
        .set('Authorization', `Bearer ${tokenUser2}`)
        .send({ mood: 'Sad', notes: 'User 2 entry' });

      const resUser1 = await request(app)
        .get('/mood-history')
        .set('Authorization', `Bearer ${tokenUser1}`);

      expect(resUser1.status).toBe(200);
      expect(resUser1.body.entries.length).toBe(1);
      expect(resUser1.body.entries[0].mood).toBe('Happy');
      expect(resUser1.body.entries[0].notes).toBe('User 1 entry');

      const resUser2 = await request(app)
        .get('/mood-history')
        .set('Authorization', `Bearer ${tokenUser2}`);

      expect(resUser2.status).toBe(200);
      expect(resUser2.body.entries.length).toBe(1);
      expect(resUser2.body.entries[0].mood).toBe('Sad');
      expect(resUser2.body.entries[0].notes).toBe('User 2 entry');
    });
  });
});
