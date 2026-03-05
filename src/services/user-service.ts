import { userRepository } from "../repository/user-repository.js";
import { UserRequestDto } from "../types/interfaces/requests/user-dto.js";

class UserService {
  async getAllUsers() {
    return await userRepository.getAllUsers();
  }

  async getUserById(id: number) {
    return await userRepository.getUserById(id);
  }

  async createUser(request: UserRequestDto) {
    return await userRepository.createUser(request);
  }

  async updateUser(id: number, request: UserRequestDto) {
    return await userRepository.updateUser(id, request);
  }

  async deleteUser(id: number) {
    return await userRepository.deleteUser(id);
  }
}

export const userService = new UserService();
