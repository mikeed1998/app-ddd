import fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { buildContainer } from '../di/container';
import { setupUserRoutes } from '../../../context/user/infraestructure/controllers/user.routes';
import errorHandler from './plugins/error-handler';
import swaggerPlugin from './plugins/swagger';


declare module 'fastify' {
  interface FastifyInstance {
    container: ReturnType<typeof buildContainer>;
  }
}

export async function buildApp() {
  const app = fastify({
    logger: {
      level: process.env.LOG_LEVEL || 'info',
      transport: process.env.NODE_ENV === 'development' ? {
        target: 'pino-pretty',
        options: {
          translateTime: 'HH:MM:ss Z',
          ignore: 'pid,hostname',
        },
      } : undefined,
    },
    trustProxy: true,
    requestIdHeader: 'x-request-id',
    requestIdLogLabel: 'requestId',
  });

  // Register plugins
  await app.register(cors, {
    origin: process.env.CORS_ORIGIN?.split(',') || true,
    credentials: true,
  });
  
  await app.register(helmet);
  await app.register(swaggerPlugin);
  await app.register(errorHandler);

  // Build and register container
  const container = buildContainer();
  app.decorate('container', container);

  // Health check
  app.get('/health', async () => {
    return { 
      status: 'ok', 
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  });

  // Setup routes
  setupUserRoutes(app);

  app.ready(() => {
    console.log('\n=== RUTAS REGISTRADAS ===');
    app.printRoutes();
    console.log('========================\n');
  });

  // Graceful shutdown
  const shutdown = async () => {
    app.log.info('Shutting down gracefully...');
    await app.close();
    await container.resolve('prisma').$disconnect();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  return app;
}