const userRepository = require('../repositories/userRepository');
class UserService {
    async getUserById(id) {
        return await userRepository.findById(id);
    }
    async getAllUsers(page = 1, limit = 10) {
        return await userRepository.findAll(page, limit);
    }
    async updateUser(id, updateData) {
        return await userRepository.updateById(id, updateData);
    }
    async deleteUser(id) {
        return await userRepository.deleteById(id);
    }
    async getProfile(userId) {
        return await userRepository.findById(userId);
    }
    async updateProfile(userId, updateData) {
        delete updateData.role;
        return await userRepository.updateById(userId, updateData);
    }
    async updatePassword(userId, currentPassword, newPassword) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        const isMatch = await userRepository.comparePassword(user, currentPassword);
        if (!isMatch) {
            throw new Error('Current password is incorrect');
        }
        return await userRepository.updatePassword(userId, newPassword);
    }
    async updateUserRole(userId, newRole) {
        return await userRepository.updateRole(userId, newRole);
    }
    async searchUsers(query, role, page = 1, limit = 10) {
        const filter = {};
        if (query) {
            filter.$or = [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } }
            ];
        }
        if (role) filter.role = role;
        return await userRepository.findAll(page, limit, filter);
    }
}
module.exports = new UserService();
