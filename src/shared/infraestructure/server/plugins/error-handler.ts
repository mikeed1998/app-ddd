import fp from 'fastify-plugin';
import { FastifyRequest, FastifyReply } from 'fastify';
import { DomainException } from '../../../exceptions/domain.exception';


function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message);
  }
  return 'An unexpected error occurred';
}

function getErrorName(error: unknown): string {
  if (error instanceof Error) return error.name;
  if (typeof error === 'object' && error !== null && 'name' in error) {
    return String(error.name);
  }
  return 'Error';
}

export default fp(async (fastify) => {
  fastify.setErrorHandler((error: unknown, request: FastifyRequest, reply: FastifyReply) => {
    fastify.log.error(error);

    // Domain exceptions
    if (error instanceof DomainException) {
      return reply.status(400).send({
        error: error.name,
        message: error.message,
        code: error.code,
        context: error.context,
        timestamp: new Date().toISOString()
      });
    }

    // Validation errors from Fastify
    if (typeof error === 'object' && error !== null && 'validation' in error) {
      return reply.status(400).send({
        error: 'Validation Error',
        message: getErrorMessage(error),
        details: (error as any).validation,
        timestamp: new Date().toISOString()
      });
    }

    // Prisma errors
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      return reply.status(409).send({
        error: 'Conflict',
        message: 'Resource already exists',
        code: error.code,
        timestamp: new Date().toISOString()
      });
    }

    // Default error
    const message = getErrorMessage(error);
    const name = getErrorName(error);
    const statusCode = (typeof error === 'object' && error !== null && 'statusCode' in error) 
      ? (error as any).statusCode 
      : 500;
    
    const responseMessage = statusCode === 500 ? 'Internal Server Error' : message;

    return reply.status(statusCode).send({
      error: name,
      message: responseMessage,
      timestamp: new Date().toISOString(),
      ...(process.env.NODE_ENV === 'development' && { 
        stack: error instanceof Error ? error.stack : undefined 
      })
    });
  });
});