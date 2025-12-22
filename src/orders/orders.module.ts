import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { OrdersController } from './orders.controller';
import { envConfig, ORDER_SERVICE } from 'src/config';

@Module({
  controllers: [OrdersController],
  providers: [],
  imports: [
    ClientsModule.register([
      {
        name: ORDER_SERVICE,
        transport: Transport.TCP,
        options: {
          host: envConfig.ORDERS_MICROSERVICE_HOST,
          port: envConfig.ORDERS_MICROSERVICE_PORT,
        },
      },
    ]),
  ],
})
export class OrdersModule {}
