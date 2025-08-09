const userRepository = require('../repositories/userRepository');

class UserService {
  async getAllUsers() {
    return await userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  async createUser(userData) {
    if (!userData.name || !userData.email) {
      throw new Error('Name and email are required');
    }
    return await userRepository.create(userData);
  }

  async updateUser(id, userData) {
    const updatedUser = await userRepository.update(id, userData);
    if (!updatedUser) throw new Error('User not found');
    return updatedUser;
  }

  async deleteUser(id) {
    const deleted = await userRepository.delete(id);
    if (!deleted) throw new Error('User not found');
    return true;
  }
}

module.exports = new UserService();