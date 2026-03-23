import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserDTO } from '../dtos/user.dtos';


export class GetUserHandler {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string): Promise<UserDTO | null> {
    const user = await this.userRepository.findById(id);
    
    if (!user) {
      return null;
    }

    return new UserDTO({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}