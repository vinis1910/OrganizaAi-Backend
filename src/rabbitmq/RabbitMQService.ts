import { Injectable } from '@nestjs/common'
import * as amqp from 'amqplib'
import ENVIRONMENT from 'src/configs/EnvironmentConfiguration'

@Injectable()
export class RabbitMQService {
  private connection: amqp.Connection
  private channel: amqp.Channel

  async connect() {
    this.connection = await amqp.connect(ENVIRONMENT.RABBITMQ_URL)
    this.channel = await this.connection.createChannel()
  }

  async sendToQueue(queue: string, payload: any) {
    if (!this.channel) await this.connect()
    await this.channel.assertQueue(queue, { durable: true })
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(payload)))
  }
}
