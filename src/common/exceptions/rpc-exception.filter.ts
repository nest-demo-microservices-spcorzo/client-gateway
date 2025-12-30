import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Response } from 'express';

@Catch(RpcException)
export class CustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const rpcError = exception.getError();
    console.log('rpcError', rpcError);
    if (
      typeof rpcError === 'object' &&
      rpcError !== null &&
      'status' in rpcError &&
      'message' in rpcError
    ) {
      const errorObj = rpcError as {
        status?: unknown;
        message?: unknown;
        [key: string]: unknown;
      };
      const rawStatus = errorObj.status;
      const numericStatus =
        typeof rawStatus === 'number' ? rawStatus : Number(rawStatus);
      const status = Number.isNaN(numericStatus) ? 400 : numericStatus;

      return response.status(status).json(errorObj);
    }

    response.status(500).json({
      status: 500,
      message: rpcError,
    });
  }
}
