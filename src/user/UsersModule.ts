import { Module } from '@nestjs/common';
import { UsersService } from './UsersService';
import { UsersController } from './UsersController';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './UserEntity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
