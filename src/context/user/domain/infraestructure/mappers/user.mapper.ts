import { User as PrismaUser } from '@prisma/client';
import { User } from '../../entities/user.entity';
import { Email } from '../../value-objects/email.vo';
import { Password } from '../../value-objects/password.vo';


export class UserMapper {
  static toDomain(prismaUser: PrismaUser): User {
    return User.reconstruct({
      id: prismaUser.id,
      email: prismaUser.email,
      password: prismaUser.password,
      name: prismaUser.name,
      createdAt: prismaUser.createdAt,
      updatedAt: prismaUser.updatedAt,
    });
  }

  static async toPersistence(user: User): Promise<any> {
    const props = user.getProps();
    return {
      id: user.id,
      email: user.email,
      password: await props.password.getHashedValue(),
      name: user.name,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }
}