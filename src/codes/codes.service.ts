import { Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface HttpCode {
  code: number;
  name: string;
  description: string;
  icon: string;
  svg: string;
  png: string;
}

@Injectable()
export class CodesService {
  private readonly codes: HttpCode[] = JSON.parse(
    readFileSync(join(process.cwd(), 'public', 'codes.json'), 'utf8'),
  ) as HttpCode[];

  findAll(): HttpCode[] {
    return this.codes;
  }

  findOne(code: number): HttpCode | undefined {
    return this.codes.find((item) => item.code === code);
  }
}
