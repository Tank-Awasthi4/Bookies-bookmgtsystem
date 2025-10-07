
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const mongoose = require('mongoose');
const userRepository = require('../repositories/userRepository');
const JWT_SECRET = process.env.JWT_SECRET || 'your_default_secret_key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const generateTokenResponse = (user) => {
    const token = jwt.sign(
        { id: user._id, role: user.role },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
    const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    };
    return {
        user: userResponse,
        token,
    };
};
class AuthService {
    async signup(userData) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            throw new Error('Invalid email format.');
        }
        if (userData.role && !['user', 'admin'].includes(userData.role)) {
            throw new Error('Invalid role. Must be user or admin.');
        }
        const existingUser = await userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('Email already in use.');
        }
        let newUser;
        try {
            userData.isVerified = true;
            newUser = await userRepository.create(userData);
            newUser.password = undefined;
            return generateTokenResponse(newUser);
        } catch (error) {
            if (error.name === 'MongoError' && error.code === 11000) {
                throw new Error('Email already in use.');
            }
            throw error;
        }
    }
    async login({ email, password }) {
        const user = await userRepository.findByEmail(email);
        if (!user || !(await user.comparePassword(password))) {
            throw new Error('Invalid email or password.');
        }
        user.password = undefined;
        return generateTokenResponse(user);
    }
    async forgotPassword(email) {
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new Error('User not found.');
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; 
        await user.save();
        return { message: 'Password reset initiated.' };
    }
    async resetPassword(token, newPassword) {
        const user = await userRepository.findByResetToken(token);
        if (!user || user.resetPasswordExpire < Date.now()) {
            throw new Error('Invalid or expired reset token.');
        }
        user.password = newPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();
        return { message: 'Password reset successfully.' };
    }
    async refreshToken(token) {
        try {
            const decoded = jwt.verify(token, JWT_SECRET);
            const user = await userRepository.findById(decoded.id);
            if (!user) {
                throw new Error('User not found');
            }
            return generateTokenResponse(user);
        } catch (error) {
            throw new Error('Invalid token');
        }
    }
}
module.exports = new AuthService();