import { Body, Controller, HttpCode, Logger, Post, UsePipes, ValidationPipe } from '@nestjs/common'
import { WhatsappService } from './WhatsappService'
import { ReceiveWhatsappMessageDTO } from './dtos/ReceiveWhatsappMessageDTO'
import { SendWhatsappMessageDTO } from './dtos/SendWhatsappMessageDTO'

@Controller('whatsapp')
export class WhatsappController {
  private readonly logger = new Logger(WhatsappController.name)

  constructor(private readonly whatsappService: WhatsappService) {}

  @Post('webhook')
  @HttpCode(200)
  @UsePipes(new ValidationPipe({ transform: true }))
  async receiveWebhook(@Body() body: ReceiveWhatsappMessageDTO): Promise<void> {
    this.logger.log('📩 Webhook recebido:', JSON.stringify(body, null, 2))

    await this.whatsappService.handleIncomingMessage(body)
  }

  @Post('send')
  @HttpCode(200)
  async sendMessage(@Body() body: SendWhatsappMessageDTO): Promise<any> {
    this.logger.log(`🚀 Enviando mensagem para ${body.to}`)
    return this.whatsappService.sendMessage(body)
  }
}
