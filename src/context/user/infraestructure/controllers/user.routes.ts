import { FastifyInstance } from 'fastify';
import { UserController } from './user.controller';

export async function setupUserRoutes(app: FastifyInstance) {
  const userController = app.container.resolve<UserController>('userController');

  app.post('/api/users', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 6 },
          name: { type: 'string' }
        }
      },
      response: {
        201: {
          type: 'object',
          properties: {
            id: { type: 'string' }
          }
        }
      }
    }
  }, userController.createUser.bind(userController));

  app.get('/api/users/:id', {
    schema: {
      params: {
        type: 'object',
        properties: {
          id: { type: 'string' }
        }
      },
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            email: { type: 'string' },
            name: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' }
          }
        }
      }
    }
  }, userController.getUser.bind(userController));
}