import { beforeAll, describe, expect, test } from '@jest/globals';
import request from 'supertest';

let app;

beforeAll(async () => {
  process.env.PORT = '3000';
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_URL =
    'postgresql://crm_user:local_dev_password@localhost:5432/crm_odontologia?schema=public';
  process.env.JWT_SECRET = 'test-secret-with-at-least-32-characters';
  process.env.JWT_EXPIRES_IN = '1d';
  process.env.CORS_ORIGIN = 'http://localhost:5173';
  ({ default: app } = await import('../src/app.js'));
});

describe('GET /api/health', () => {
  test('returns an ok status and an ISO timestamp', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
  });

  test('returns a JSON error envelope for unknown routes', async () => {
    const response = await request(app).get('/api/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: 'Ruta no encontrada', code: 'NOT_FOUND' });
  });
});
