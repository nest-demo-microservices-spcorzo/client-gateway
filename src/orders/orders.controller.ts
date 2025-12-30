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
import { catchError } from 'rxjs';
import { PaginateResultsDto } from 'src/common/dto/paginate-results.dto';
import { NATS_SERVICE } from 'src/config';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Get()
  findAll(@Query() paginateResultsDto: PaginateResultsDto) {
    return this.client.send('findAllOrders', paginateResultsDto);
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
