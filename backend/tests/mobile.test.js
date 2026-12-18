const request = require('supertest');
const app = require('../src/app');

describe('Mobile Accessibility & Health Endpoints', () => {
  it('GET /mobile-accessibility returns status ok and mobile features', async () => {
    const res = await request(app).get('/mobile-accessibility');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: 'ok',
      responsive: true,
      message: 'Application is optimized for mobile devices',
      features: [
        'Responsive layouts',
        'Touch-friendly controls',
        'Mobile navigation'
      ]
    });
  });

  it('GET /health returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('GET /api/v1/health returns status ok', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
