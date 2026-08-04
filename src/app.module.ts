import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductsModule } from './products/products.module';
import { AuthController } from './auth/auth.controller';
import { LoggingMiddleware } from './middlewares/logging.middleware';
import { TokenMiddleware } from './middlewares/tokenBasedAuth.middleware';
import { ContentType } from './middlewares/ContentType.middleware';

@Module({
  imports: [ProductsModule],
  controllers: [AppController, ProductsController, AuthController],
  providers: [AppService, ProductsService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(LoggingMiddleware).forRoutes("*");
    // consumer.apply(TokenMiddleware).forRoutes('/health', "/token");
    consumer.apply(ContentType).forRoutes('*');
  }
}
