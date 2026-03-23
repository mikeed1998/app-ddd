import { ContainerType } from '../../di/container';

declare module 'fastify' {
  interface FastifyInstance {
    container: ContainerType;
  }
}