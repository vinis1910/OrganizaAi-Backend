import { Module } from '@nestjs/common'
import { CategoryEntity } from './CategoryEntity'
import { TypeOrmModule } from '@nestjs/typeorm'
import { UserEntity } from 'src/user/UserEntity'

@Module({
  imports: [TypeOrmModule.forFeature([CategoryEntity])],
})
export class CategoriesModule {}
