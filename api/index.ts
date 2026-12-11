import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { join } from 'node:path';
import { AppModule } from '../src/app.module';

const server = express();
let ready: Promise<void> | undefined;

async function bootstrap() {
  server.use(express.static(join(process.cwd(), 'public')));
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  app.enableCors();
  await app.init();
}

export default async function handler(req: any, res: any) {
  ready ??= bootstrap();
  await ready;
  server(req, res);
}