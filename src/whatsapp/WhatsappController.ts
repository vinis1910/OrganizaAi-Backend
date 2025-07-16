import {
    Body,
    Controller,
    Headers,
    HttpCode,
    Logger,
    Post,
  } from '@nestjs/common';
  import { WhatsappService } from './WhatsappService';
  import { ReceiveWhatsappMessageDTO } from './dtos/ReceiveWhatsappMessageDTO';
import { SendWhatsappMessageDTO } from './dtos/SendWhatsappMessageDTO';
  
  @Controller('whatsapp')
  export class WhatsappController {
    private readonly logger = new Logger(WhatsappController.name);
  
    constructor(private readonly whatsappService: WhatsappService) {}
  
    @Post('webhook')
    @HttpCode(200)
    async receiveWebhook(
        @Body() body: ReceiveWhatsappMessageDTO,
    ): Promise<void> {
        this.logger.log('📩 Webhook recebido:', JSON.stringify(body, null, 2));

        if (!body?.data?.message?.conversation) {
            this.logger.warn('⚠️ Webhook recebido sem conteúdo de mensagem');
            return;
        }

        await this.whatsappService.handleIncomingMessage(body);
    }

    @Post('send')
    @HttpCode(200)
    async sendMessage(
        @Body() body: SendWhatsappMessageDTO,
    ): Promise<any> {
        this.logger.log(`🚀 Enviando mensagem para ${body.to}`);
        return this.whatsappService.sendMessage(body);
    }

  }
  