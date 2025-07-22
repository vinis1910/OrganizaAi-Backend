import {
  BadRequestException,
  Injectable,
  Logger,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import axios from 'axios'

import { WhatsappMessageEntity } from './entites/WhatsappEntity'
import { ReceiveWhatsappMessageDTO } from './dtos/ReceiveWhatsappMessageDTO'
import { SendWhatsappMessageDTO } from './dtos/SendWhatsappMessageDTO'

import ENVIRONMENT from 'src/configs/EnvironmentConfiguration'
import { UserEntity } from 'src/user/UserEntity'
import { DefaultMessageEntity } from './entites/DefaultMessageEntity'
import { RabbitMQService } from 'src/rabbitmq/RabbitMQService'

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name)

  constructor(
    @InjectRepository(WhatsappMessageEntity)
    private readonly messageRepo: Repository<WhatsappMessageEntity>,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,

    @InjectRepository(DefaultMessageEntity)
    private readonly defaultMessageRepo: Repository<DefaultMessageEntity>,

    private readonly rabbitMQService: RabbitMQService,
  ) {}

  async handleIncomingMessage(dto: ReceiveWhatsappMessageDTO): Promise<void> {
    const direction = dto.data.key.fromMe ? 'OUT' : 'IN';
  
    const senderPhone = dto.sender.match(/^(\d+)(?=@)/)?.[0];
    const receiverPhone = dto.data.key.remoteJid.match(/^(\d+)(?=@)/)?.[0];
  
    if (!senderPhone || !receiverPhone) {
      this.logger.warn('❗ Número de telefone inválido no formato do JID');
      return;
    }
  
    const user = await this.userRepository.findOne({ where: { phone: senderPhone } });
    if (!user) {
      const defaultMessage = await this.defaultMessageRepo.findOne({
        where: { messageType: 'USER_NOT_FOUND', isActive: true },
      });
      if (defaultMessage) {
        await this.sendMessage({ to: receiverPhone, body: defaultMessage.content });
      }
      this.logger.warn(`📵 Número não cadastrado: ${senderPhone}`);
      return;
    }
  
    let messageType: 'TEXT' | 'AUDIO' | 'IMAGE' = 'TEXT';
    let content = '';
    let targetQueue = 'whatsapp.text';
  
    const msg = dto.data.message;
  
    switch (dto.data.messageType) {
      case 'audioMessage':
        if (msg?.audioMessage?.url) {
          messageType = 'AUDIO';
          content = msg.audioMessage.url;
          targetQueue = 'whatsapp.audio';
        } else {
          this.logger.warn('⚠️ Mensagem de áudio sem URL.');
          return;
        }
        break;
  
      case 'imageMessage':
        if (msg?.imageMessage?.url) {
          messageType = 'IMAGE';
          content = msg.imageMessage.url;
          targetQueue = 'whatsapp.image';
        } else {
          this.logger.warn('⚠️ Mensagem de imagem sem URL.');
          return;
        }
        break;
  
      case 'conversation':
        if (msg?.conversation) {
          messageType = 'TEXT';
          content = msg.conversation;
          targetQueue = 'whatsapp.text';
        } else {
          this.logger.warn('⚠️ Mensagem de texto sem conteúdo.');
          return;
        }
        break;
  
      default:
        this.logger.warn(`⚠️ Tipo de mensagem não suportado: ${dto.data.messageType}`);
        return;
    }
  
    const message = this.messageRepo.create({
      messageId: dto.data.key.id,
      sender: senderPhone,
      receiver: receiverPhone,
      message: content,
      timestamp: new Date(dto.date_time),
      direction,
    });
    await this.messageRepo.save(message);
  
    await this.rabbitMQService.sendToQueue(targetQueue, {
      userId: user.id,
      phone: senderPhone,
      type: messageType,
      content,
      timestamp: new Date(dto.date_time),
    });
  
    this.logger.log(
      `📩 [${direction}] ${senderPhone} → ${receiverPhone}: (${messageType}) ${content} → [Fila: ${targetQueue}]`,
    );
  }
  

  async sendMessage(dto: SendWhatsappMessageDTO): Promise<{ message: string }> {
    const payload = {
      number: dto.to,
      text: dto.body,
    };

    try {
      const response = await axios.post(
        `${ENVIRONMENT.WHATSAPP_API_URL}/message/sendText/${ENVIRONMENT.WHATSAPP_INSTANCE}`,
        payload,
        {
          headers: {
            apikey: ENVIRONMENT.WHATSAPP_API_KEY,
          },
        },
      );

      await this.messageRepo.save({
        messageId: response.data?.data?.id ?? 'unknown',
        sender: 'system',
        receiver: dto.to,
        message: dto.body,
        timestamp: new Date(),
        direction: 'OUT',
      });

      this.logger.log(`✅ Mensagem enviada para ${dto.to}`);

      return {
        message: 'Mensagem enviada com sucesso.',
      };
    } catch (error) {
      this.logger.error(`❌ Falha ao enviar mensagem para ${dto.to}`, error);
      throw new BadRequestException('Erro ao enviar mensagem via WhatsApp');
    }
  }
}
