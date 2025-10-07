
const userRepository = require('../repositories/userRepository');
const generateToken = require('../utils/generateToken'); 

const generateTokenResponse = (user) => {
    const token = generateToken(user); 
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
        const existingUser = await userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('Email already in use.');
        }
        const newUser = await userRepository.create(userData);
        newUser.password = undefined; 
        return generateTokenResponse(newUser);
    }
    async login({ email, password }) {
        const user = await userRepository.findByEmail(email);
        if (!user || !(await user.comparePassword(password))) { 
            throw new Error('Invalid email or password.');
        }
        user.password = undefined; 
        return generateTokenResponse(user);
    }
}
module.exports = new AuthService();