import { createContainer, asClass, asValue } from 'awilix';
import { PrismaClient } from '@prisma/client';
import { getPrismaClient } from '../database/prisma';
import { PrismaUserRepository } from '../../../context/user/domain/infraestructure/repositories/prisma-user.repository';
import { CreateUserHandler } from '../../../context/user/application/commands/create-user.handler';
import { GetUserHandler } from '../../../context/user/application/queries/get-user.handler';
import { UserController } from '../../../context/user/infraestructure/controllers/user.controller';

export function buildContainer() {
  const prisma = getPrismaClient();

  const container = createContainer();

  container.register({
    // Database
    prisma: asValue(prisma),
    
    // Repositories
    userRepository: asClass(PrismaUserRepository).singleton(),
    
    // Application Handlers
    createUserHandler: asClass(CreateUserHandler).singleton(),
    getUserHandler: asClass(GetUserHandler).singleton(),
    
    // Controllers
    userController: asClass(UserController).singleton(),
  });

  return container;
}

export type ContainerType = ReturnType<typeof buildContainer>;