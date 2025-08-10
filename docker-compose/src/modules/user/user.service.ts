import { UserRepository } from './user.repository.js';
import { User } from './user.type.js';

export class UserService {
  private userRepository = new UserRepository();

  getAllUsers() {
    return this.userRepository.getAllUsers();
  }

  getUserById(id: number) {
    return this.userRepository.getUserById(id);
  }

  createUser(user: User) {
    return this.userRepository.createUser(user);
  }
}
