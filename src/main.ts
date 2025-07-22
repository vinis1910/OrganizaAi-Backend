import { NestFactory } from '@nestjs/core'
import { AppModule } from './AppModule'
import ENVIRONMENT from './configs/EnvironmentConfiguration'
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useLogger(['error', 'warn', 'debug', 'log', 'verbose'])
  //app.enableCors({})
  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
  await app.listen(ENVIRONMENT.PORT ?? '0.0.0.0')
}
bootstrap()
