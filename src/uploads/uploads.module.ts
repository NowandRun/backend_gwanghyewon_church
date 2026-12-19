import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UploadsService } from './uploads.service';
import { S3UploadsService } from './s3uploads.service';
import { UploadsController } from './uploads.controller';

@Global()
@Module({
  imports: [ConfigModule],
  controllers: [UploadsController],
  providers: [UploadsService, S3UploadsService],
  exports: [UploadsService, S3UploadsService],
})
export class UploadsModule {}
