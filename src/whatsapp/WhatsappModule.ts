import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { WhatsappController } from './WhatsappController'
import { WhatsappService } from './WhatsappService'
import { WhatsappMessageEntity } from './entites/WhatsappEntity'
import { UserEntity } from 'src/user/UserEntity'
import { RabbitMQService } from 'src/rabbitmq/RabbitMQService'
import { DefaultMessageEntity } from './entites/DefaultMessageEntity'

@Module({
  imports: [TypeOrmModule.forFeature([WhatsappMessageEntity, UserEntity, DefaultMessageEntity])],
  controllers: [WhatsappController],
  providers: [WhatsappService, RabbitMQService],
  exports: [WhatsappService],
})
export class WhatsappModule {}
