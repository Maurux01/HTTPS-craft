import {
  Controller,
  Get,
  Header,
  NotFoundException,
  Param,
  StreamableFile,
} from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { CodesService } from './codes.service';

type ImageFormat = 'png' | 'svg';

@Controller()
export class CodesController {
  constructor(private readonly codesService: CodesService) {}

  @Get(['/', 'index.html'])
  async findIndex(): Promise<StreamableFile> {
    const html = await readFile(join(process.cwd(), 'public', 'index.html'));
    return new StreamableFile(html, { type: 'text/html; charset=utf-8' });
  }

  @Get('codes.json')
  findAll() {
    return this.codesService.findAll();
  }

  @Get(':code.png')
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  findPng(@Param('code') code: string) {
    return this.findImage(code, 'png');
  }

  @Get(':code.svg')
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  findSvg(@Param('code') code: string) {
    return this.findImage(code, 'svg');
  }

  @Get(':code')
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  findDefault(@Param('code') code: string) {
    return this.findImage(code, 'png');
  }

  private async findImage(
    rawCode: string,
    format: ImageFormat,
  ): Promise<StreamableFile> {
    const code = Number(rawCode);
    const httpCode =
      /^\d+$/.test(rawCode) && String(code) === rawCode
        ? this.codesService.findOne(code)
        : undefined;

    if (!httpCode) {
      throw new NotFoundException(`No existe una imagen para ${rawCode}`);
    }

    try {
      const image = await readFile(
        join(process.cwd(), 'public', 'img', `${code}.${format}`),
      );
      return new StreamableFile(image, {
        type: format === 'png' ? 'image/png' : 'image/svg+xml',
      });
    } catch {
      throw new NotFoundException(`No se encontró ${code}.${format}`);
    }
  }
}
