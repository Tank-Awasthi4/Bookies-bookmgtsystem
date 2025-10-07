const authService = require('../services/authService');

class AuthController {
   
    async signup(req, res) {
        try {
            const userData = req.body;
            const tokenResponse = await authService.signup(userData);
            res.status(201).json(tokenResponse);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
  
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const tokenResponse = await authService.login({ email, password });
            res.status(200).json(tokenResponse);
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
   
    async logout(req, res) {
        res.status(200).json({ message: 'Logged out successfully' });
    }
   
    async forgotPassword(req, res) {
        try {
            const { email } = req.body;
            const result = await authService.forgotPassword(email);
            res.status(200).json(result);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
   
    async resetPassword(req, res) {
        try {
            const { token, newPassword } = req.body;
            const result = await authService.resetPassword(token, newPassword);
            res.status(200).json(result);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
   
    async refreshToken(req, res) {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({ message: 'No token provided' });
            }
            const token = authHeader.split(' ')[1];
            const tokenResponse = await authService.refreshToken(token);
            res.status(200).json(tokenResponse);
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
}
module.exports = new AuthController();