import { Module } from '@nestjs/common';
import { FilesService } from './FilesService';
import { FilesController } from './FilesController';
import { FileEntity } from './FileEntity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([FileEntity])],
  providers: [FilesService],
  controllers: [FilesController],
})
export class FilesModule {}
