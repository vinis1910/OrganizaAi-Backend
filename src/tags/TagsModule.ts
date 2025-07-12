import { Module } from '@nestjs/common'
import { TagsService } from './TagsService'
import { TagsController } from './TagsController'
import { TypeOrmModule } from '@nestjs/typeorm'
import { TagEntity } from './TagEntity'
import { UserEntity } from 'src/user/UserEntity'

@Module({
  imports: [TypeOrmModule.forFeature([TagEntity, UserEntity])],
  providers: [TagsService],
  controllers: [TagsController],
})
export class TagsModule {}
