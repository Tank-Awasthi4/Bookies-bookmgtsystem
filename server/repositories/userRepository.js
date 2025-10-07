
const User = require('../models/Users.js'); 
class UserRepository {
    async findByEmail(email) {
        return await User.findOne({ email: { $regex: new RegExp(email, 'i') } }).select('+password');
    }
    async findByVerificationToken(token) {
        return await User.findOne({ verificationToken: token });
    }
    async findByResetToken(token) {
        return await User.findOne({ resetPasswordToken: token });
    }
    async create(userData) {
        const user = new User(userData);
        return await user.save();
    }
    async findById(id) {
        return await User.findById(id);
    }
    async findAll(page = 1, limit = 10, filter = {}) {
        const skip = (page - 1) * limit;
        return await User.find(filter).skip(skip).limit(limit);
    }
    async updateById(id, updateData) {
        return await User.findByIdAndUpdate(id, updateData, { new: true });
    }
    async deleteById(id) {
        return await User.findByIdAndUpdate(id, { isActive: false }, { new: true });
    }
   
    async addBorrowedBook(userId, borrowedBookData) {
        return await User.findByIdAndUpdate(
            userId,
            { $push: { borrowedBooks: borrowedBookData } },
            { new: true }
        );
    }
   
    async updateBorrowedBook(userId, transactionId, updateData) {
        return await User.findOneAndUpdate(
            { _id: userId, "borrowedBooks.transactionId": transactionId },
            { $set: { "borrowedBooks.$": updateData } },
            { new: true }
        );
    }
   
    async updateRole(userId, newRole) {
        return await User.findByIdAndUpdate(userId, { role: newRole }, { new: true });
    }
  
    async comparePassword(user, enteredPassword) {
        return await user.comparePassword(enteredPassword);
    }
   
    async updatePassword(userId, newPassword) {
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        return await User.findByIdAndUpdate(userId, { password: hashedPassword }, { new: true });
    }
}
module.exports = new UserRepository();
