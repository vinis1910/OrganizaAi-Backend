import { NestFactory } from '@nestjs/core'
import { AppModule } from './AppModule'
import ENVIRONMENT from './configs/EnvironmentConfiguration'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useLogger(['error', 'warn', 'debug', 'log', 'verbose'])
  //app.enableCors({})
  await app.listen(ENVIRONMENT.PORT ?? '0.0.0.0')
}
bootstrap()
