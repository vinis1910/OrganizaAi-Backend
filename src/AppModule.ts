import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { UsersModule } from './user/UsersModule'
import { FilesModule } from './files/FilesModule'
import { TransactionsModule } from './transactions/TransactionsModule'
import { ReportsModule } from './reports/ReportsModule'
import { TagsModule } from './tags/TagsModule'
import { CategoriesModule } from './categories/CategoriesModule'
import { Database } from './configs/DatabaseConfiguration'
import { AuthModule } from './auth/AuthModules'
import { WhatsappModule } from './whatsapp/WhatsappModule'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    Database,
    AuthModule,
    UsersModule,
    FilesModule,
    TransactionsModule,
    ReportsModule,
    TagsModule,
    CategoriesModule,
    WhatsappModule
  ],
})
export class AppModule {}
