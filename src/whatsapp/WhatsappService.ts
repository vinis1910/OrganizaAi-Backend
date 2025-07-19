import { Injectable, Logger } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import axios from 'axios'
import { WhatsappMessageEntity } from './WhatsappEntity'
import { ReceiveWhatsappMessageDTO } from './dtos/ReceiveWhatsappMessageDTO'
import { SendWhatsappMessageDTO } from './dtos/SendWhatsappMessageDTO'
import ENVIRONMENT from 'src/configs/EnvironmentConfiguration'

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name)

  constructor(
    @InjectRepository(WhatsappMessageEntity)
    private readonly messageRepo: Repository<WhatsappMessageEntity>,
  ) {}

  async handleIncomingMessage(dto: ReceiveWhatsappMessageDTO) {
    const direction = dto.data.key.fromMe ? 'OUT' : 'IN'

    const message = this.messageRepo.create({
      messageId: dto.data.key.id,
      sender: dto.sender,
      receiver: dto.data.key.remoteJid,
      message: dto.data.message.conversation,
      timestamp: new Date(dto.date_time),
      direction,
    })

    await this.messageRepo.save(message)

    this.logger.log(`📩 [${direction}] ${dto.sender} → ${dto.data.key.remoteJid}: ${dto.data.message.conversation}`)
  }

  async sendMessage(dto: SendWhatsappMessageDTO) {
    const payload = {
      number: dto.to,
      text: dto.body,
    }

    const response = await axios.post(`${ENVIRONMENT.WHATSAPP_API_URL}/message/sendText/${ENVIRONMENT.WHATSAPP_INSTANCE}`, payload, {
      headers: {
        apikey: ENVIRONMENT.WHATSAPP_API_KEY,
      },
    })

    await this.messageRepo.save({
      messageId: response.data?.data?.id ?? 'unknown',
      sender: 'system',
      receiver: dto.to,
      message: dto.body,
      timestamp: new Date(),
      direction: 'OUT',
    })

    this.logger.log(`✅ Mensagem enviada para ${dto.to}`)
    return {
      message: `Mensagem enviado com sucesso.`,
    }
  }
}
