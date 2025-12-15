import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './users/entities/user.entity';
import { DseMarketModule } from './dse-market/dse-market.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 3307,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'root_password',
      database: process.env.DB_DATABASE || 'biniyog',
      entities: [User],
      synchronize: true, // Only for development - set to false in production
    }),
    TypeOrmModule.forFeature([User]),
    DseMarketModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

