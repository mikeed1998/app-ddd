import { FastifyRequest, FastifyReply } from 'fastify';
import { CreateUserHandler } from '../../application/commands/create-user.handler';
import { GetUserHandler } from '../../application/queries/get-user.handler';


export class UserController {
  constructor(
    private createUserHandler: CreateUserHandler,
    private getUserHandler: GetUserHandler
  ) {}

  async createUser(
    request: FastifyRequest<{
      Body: { email: string; password: string; name?: string };
    }>,
    reply: FastifyReply
  ) {
    const userId = await this.createUserHandler.execute(request.body);
    return reply.status(201).send({ id: userId });
  }

  async getUser(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const user = await this.getUserHandler.execute(request.params.id);
    if (!user) {
      return reply.status(404).send({ error: 'Not Found', message: 'User not found' });
    }
    return reply.send(user);
  }
}