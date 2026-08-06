import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductsModule } from './products/products.module';
import { AuthController } from './auth/auth.controller';
import { LoggerMiddleware } from './middlewares/logging.middleware';
import { TokenMiddleware } from './middlewares/tokenBasedAuth.middleware';
import { ContentType } from './middlewares/ContentType.middleware';
import { ConvertMiddleware } from './middlewares/convert.middleware';
import { RequestDetailsMiddleware } from './middlewares/request-details/request-details.middleware';
import { TimeStampMiddleware } from './middlewares/time-stamp/time-stamp.middleware';
import { UserService } from './services/user/user.service';

@Module({
  imports: [ProductsModule],
  controllers: [AppController, ProductsController, AuthController],
  providers: [AppService, ProductsService, UserService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes(AppController);
  }
}
