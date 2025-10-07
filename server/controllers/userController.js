const userService = require('../services/userService');

class UserController {
   
    async getMe(req, res) {
        try {
            const user = await userService.getProfile(req.user.id);
            res.status(200).json({ success: true, data: user });
        } catch (err) {
            console.error('Error in getMe:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
   
    async updateMe(req, res) {
        try {
            const user = await userService.updateProfile(req.user.id, req.body);
            res.status(200).json({ success: true, data: user });
        } catch (err) {
            console.error('Error in updateMe:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async updatePassword(req, res) {
        try {
            const { currentPassword, newPassword } = req.body;
            await userService.updatePassword(req.user.id, currentPassword, newPassword);
            res.status(200).json({ success: true, message: 'Password updated successfully' });
        } catch (err) {
            console.error('Error in updatePassword:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async getAllUsers(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const users = await userService.getAllUsers(page, limit);
            res.status(200).json({ success: true, data: users, page, limit });
        } catch (err) {
            console.error('Error in getAllUsers:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }

    async getUserById(req, res) {
        try {
            const user = await userService.getUserById(req.params.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.status(200).json({ success: true, data: user });
        } catch (err) {
            console.error('Error in getUserById:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
   
    async updateUser(req, res) {
        try {
            const user = await userService.updateUser(req.params.id, req.body);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.status(200).json({ success: true, data: user });
        } catch (err) {
            console.error('Error in updateUser:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
   
    async deleteUser(req, res) {
        try {
            const user = await userService.deleteUser(req.params.id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.status(200).json({ success: true, message: 'User deleted successfully' });
        } catch (err) {
            console.error('Error in deleteUser:', err);
            res.status(400).json({ success: false, message: err.message });
        }
    }
  
    async searchUsers(req, res) {
        try {
            const { query, role, page, limit } = req.query;
            const users = await userService.searchUsers(query, role, parseInt(page) || 1, parseInt(limit) || 10);
            res.status(200).json({ success: true, data: users });
        } catch (err) {
            console.error('Error in searchUsers:', err);
            res.status(500).json({ success: false, message: err.message });
        }
    }
}
module.exports = new UserController();
