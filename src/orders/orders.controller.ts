import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError, firstValueFrom } from 'rxjs';
import { PaginateResultsDto } from 'src/common/dto/paginate-results.dto';
import { NATS_SERVICE } from 'src/config';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Get()
  async findAll(@Query() paginateResultsDto: PaginateResultsDto) {
    try {
      const orders = await firstValueFrom(
        this.client.send('findAllOrders', paginateResultsDto),
      );
      return orders;
    } catch (error) {
      console.log('ERROR IN CONTROLLER:', error);
      throw new RpcException(error);
    }
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.client.send('findOneOrder', { id }).pipe(
      catchError((error: RpcException) => {
        throw new RpcException(error);
      }),
    );
  }

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.client.send('createOrder', createOrderDto).pipe(
      catchError((error: RpcException) => {
        throw new RpcException(error);
      }),
    );
  }

  @Patch(':id/update-status')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.client
      .send('changeOrderStatus', { id, ...updateOrderStatusDto })
      .pipe(
        catchError((error: RpcException) => {
          throw new RpcException(error);
        }),
      );
  }
}
