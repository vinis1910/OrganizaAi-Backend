import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { WhatsappController } from './WhatsappController'
import { WhatsappService } from './WhatsappService'
import { WhatsappMessageEntity } from './WhatsappEntity'

@Module({
  imports: [TypeOrmModule.forFeature([WhatsappMessageEntity])],
  controllers: [WhatsappController],
  providers: [WhatsappService],
  exports: [WhatsappService],
})
export class WhatsappModule {}
