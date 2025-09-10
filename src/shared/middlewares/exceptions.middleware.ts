// all-exceptions-logger.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsLoggerFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsLoggerFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      this.logger.error(
        `HTTP ${status} on ${request.method} ${request.url}`,
        exception.stack,
      );
      response.status(status).json(exception.getResponse());
    } else {
      this.logger.error(
        `Unexpected error on ${request.method} ${request.url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
      response.status(500).json({
        statusCode: 500,
        message: 'Internal server error',
      });
    }
  }
}
