const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

describe('Reminder Endpoints', () => {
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

  describe('POST /reminders', () => {
    it('POST /reminders with valid data → 201', async () => {
      const res = await request(app)
        .post('/reminders')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({
          exercise: 'Deep Breathing Exercise',
          frequency: 'Daily',
          time: '08:00 AM'
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('message', 'Reminder created successfully');
      expect(res.body.reminder).toEqual({
        id: expect.any(String),
        exercise: 'Deep Breathing Exercise',
        frequency: 'Daily',
        time: '08:00 AM'
      });
    });

    it('POST /reminders with missing fields → 400', async () => {
      const res = await request(app)
        .post('/reminders')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({
          exercise: 'Deep Breathing Exercise'
          // frequency and time missing
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
      expect(res.body).toHaveProperty('details');
      expect(Array.isArray(res.body.details)).toBe(true);
    });
  });

  describe('GET /reminders', () => {
    it('GET /reminders returns user\'s reminders', async () => {
      await request(app)
        .post('/reminders')
        .set('Authorization', `Bearer ${tokenUser1}`)
        .send({
          exercise: 'Body Scan Meditation',
          frequency: 'Weekly',
          time: '09:00 PM'
        });

      await request(app)
        .post('/reminders')
        .set('Authorization', `Bearer ${tokenUser2}`)
        .send({
          exercise: 'Mindful Walking',
          frequency: 'Daily',
          time: '07:00 AM'
        });

      const resUser1 = await request(app)
        .get('/reminders')
        .set('Authorization', `Bearer ${tokenUser1}`);

      expect(resUser1.status).toBe(200);
      expect(resUser1.body).toHaveProperty('reminders');
      expect(Array.isArray(resUser1.body.reminders)).toBe(true);
      expect(resUser1.body.reminders.length).toBe(1);
      expect(resUser1.body.reminders[0].exercise).toBe('Body Scan Meditation');

      const resUser2 = await request(app)
        .get('/reminders')
        .set('Authorization', `Bearer ${tokenUser2}`);

      expect(resUser2.status).toBe(200);
      expect(resUser2.body.reminders.length).toBe(1);
      expect(resUser2.body.reminders[0].exercise).toBe('Mindful Walking');
    });
  });
});
