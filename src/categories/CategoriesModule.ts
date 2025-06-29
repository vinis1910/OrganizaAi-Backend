import { Module } from '@nestjs/common';
import { CategoriesService } from './CategoriesService';
import { CategoriesController } from './CategoriesController';
import { CategoryEntity } from './CategoryEntity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryEntity])],
  providers: [CategoriesService],
  controllers: [CategoriesController],
})
export class CategoriesModule {}
