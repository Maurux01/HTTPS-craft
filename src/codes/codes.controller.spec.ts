import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { CodesModule } from './codes.module';

describe('CodesController', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [CodesModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('lists supported HTTP codes', async () => {
    const response = await request(app.getHttpServer())
      .get('/codes.json')
      .expect(200);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: 404, name: 'Not Found' }),
      ]),
    );
  });

  it.each(['/404', '/404.png'])('serves a PNG at %s', async (path) => {
    const response = await request(app.getHttpServer()).get(path).expect(200);
    expect(response.headers['content-type']).toContain('image/png');
    expect(response.body).toBeInstanceOf(Buffer);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('serves an SVG', async () => {
    const response = await request(app.getHttpServer())
      .get('/404.svg')
      .expect(200);
    expect(response.headers['content-type']).toContain('image/svg+xml');
    expect(response.body.toString()).toContain('<svg');
  });

  it.each([
    '/999',
    '/999.png',
    '/999.svg',
    '/nope',
    '/nope.png',
    '/0404',
    '/4e2',
    '/0x194',
    '/404.0',
  ])('returns 404 for %s', async (path) => {
    await request(app.getHttpServer()).get(path).expect(404);
  });
});
