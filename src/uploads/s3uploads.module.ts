import { DynamicModule, Global, Module } from '@nestjs/common';
import { S3UploadsService } from './s3uploads.service';
import { UploadsService } from './uploads.service';

export interface S3UploadsModuleOptions {
  bucket: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
}

@Global()
@Module({})
export class S3UploadsModule {
  static forRootAsync(options: {
    imports?: any[];
    useFactory: (...args: any[]) => S3UploadsModuleOptions;
    inject?: any[];
  }): DynamicModule {
    return {
      global: true,
      module: S3UploadsModule,
      imports: options.imports || [],
      providers: [
        {
          provide: 'UPLOADS_OPTIONS',
          useFactory: options.useFactory,
          inject: options.inject || [],
        },
        UploadsService,
        S3UploadsService,
      ],
      exports: [UploadsService, S3UploadsService],
    };
  }
}
