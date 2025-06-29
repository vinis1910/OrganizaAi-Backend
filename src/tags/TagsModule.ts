import { Module } from '@nestjs/common';
import { TagsService } from './TagsService';
import { TagsController } from './TagsController';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagEntity } from './TagEntity';

@Module({
  imports: [TypeOrmModule.forFeature([TagEntity])],
  providers: [TagsService],
  controllers: [TagsController],
})
export class TagsModule {}
