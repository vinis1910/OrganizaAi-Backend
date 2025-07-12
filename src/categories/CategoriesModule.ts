import { Module } from '@nestjs/common'
import { CategoriesService } from './CategoriesService'
import { CategoriesController } from './CategoriesController'
import { CategoryEntity } from './CategoryEntity'
import { TypeOrmModule } from '@nestjs/typeorm'
import { UserEntity } from 'src/user/UserEntity'

@Module({
  imports: [TypeOrmModule.forFeature([CategoryEntity, UserEntity])],
  providers: [CategoriesService],
  controllers: [CategoriesController],
})
export class CategoriesModule {}
