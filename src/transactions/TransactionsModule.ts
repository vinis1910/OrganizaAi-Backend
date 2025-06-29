import { Module } from '@nestjs/common';
import { TransactionsService } from './TransactionsService';
import { TransactionsController } from './TransactionsController';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionEntity } from './TransactionEntity';

@Module({
  imports: [TypeOrmModule.forFeature([TransactionEntity])],
  providers: [TransactionsService],
  controllers: [TransactionsController],
})
export class TransactionsModule {}
