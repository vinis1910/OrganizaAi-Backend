import { Module } from '@nestjs/common'
import { TransactionsService } from './TransactionsService'
import { TransactionsController } from './TransactionsController'
import { TypeOrmModule } from '@nestjs/typeorm'
import { TransactionEntity } from './TransactionEntity'
import { UserEntity } from 'src/user/UserEntity'

@Module({
  imports: [TypeOrmModule.forFeature([TransactionEntity, UserEntity])],
  providers: [TransactionsService],
  controllers: [TransactionsController],
})
export class TransactionsModule {}
