const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

describe('Mindfulness Exercises Endpoints', () => {
  let token;

  beforeAll(async () => {
    await connect();
    const res = await request(app)
      .post('/auth/signup')
      .send({
        name: 'Tester',
        email: 'tester@example.com',
        password: 'password123'
      });
    token = res.body.token;
  });

  afterAll(async () => {
    await close();
  });

  it('GET /mindfulness-exercises requires JWT authentication', async () => {
    const res = await request(app).get('/mindfulness-exercises');
    expect(res.status).toBe(401);
  });

  it('GET /mindfulness-exercises returns at least 6 exercises', async () => {
    const res = await request(app)
      .get('/mindfulness-exercises')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('exercises');
    expect(Array.isArray(res.body.exercises)).toBe(true);
    expect(res.body.exercises.length).toBeGreaterThanOrEqual(6);
    expect(res.body.exercises[0]).toHaveProperty('id');
    expect(res.body.exercises[0]).toHaveProperty('title');
    expect(res.body.exercises[0]).toHaveProperty('description');
    expect(res.body.exercises[0]).toHaveProperty('instructions');
    expect(Array.isArray(res.body.exercises[0].instructions)).toBe(true);
  });
});
