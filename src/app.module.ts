import { Module } from '@nestjs/common';
import { CodesModule } from './codes/codes.module';
import { ImagesController } from './images/images.controller';
import { StatusController } from './status/status.controller';

@Module({
  imports: [CodesModule],
  controllers: [ImagesController, StatusController],
  providers: [],
})
export class AppModule {}
