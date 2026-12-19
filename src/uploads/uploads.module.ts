import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UploadsController } from './uploads.controller';
import { UploadsService } from './uploads.service';
import { S3UploadsService } from './s3uploads.service';

@Global()
@Module({
  imports: [ConfigModule],
  controllers: [UploadsController],
  providers: [
    UploadsService,
    S3UploadsService,
    {
      provide: 'UPLOADS_OPTIONS',
      useValue: null,
    },
  ],
  exports: [UploadsService, S3UploadsService],
})
export class UploadsModule {}
