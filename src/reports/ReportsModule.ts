import { Module } from '@nestjs/common';
import { ReportsService } from './ReportsService';
import { ReportsController } from './ReportsController';
import { ReportEntity } from './ReportEntity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ReportEntity])],
  providers: [ReportsService],
  controllers: [ReportsController],
})
export class ReportsModule {}
