import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { CreateUserCommand } from './create-user.command';


export class CreateUserHandler {
  constructor(private userRepository: IUserRepository) {}

  async execute(command: CreateUserCommand): Promise<string> {
    const existingUser = await this.userRepository.findByEmail(command.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const user = User.create({
      email: command.email,
      password: command.password,
      name: command.name,
    });

    await this.userRepository.save(user);
    return user.id;
  }
}