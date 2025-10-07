const { body, validationResult } = require('express-validator');
const validateBookCreate = [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('author').trim().notEmpty().withMessage('Author is required'),
    body('genre').trim().notEmpty().withMessage('Genre is required'),
    body('isbn').trim().notEmpty().matches(/^\d{10,13}$/).withMessage('ISBN must be 10-13 digits'),
    body('totalCopies').isInt({ min: 0 }).withMessage('Total copies must be a positive integer'),
    body('borrowFee').isFloat({ min: 0 }).withMessage('Borrow fee must be a positive number'),
    body('coverImage').optional().isString().withMessage('Cover image must be a string'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
const validateBookUpdate = [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('author').optional().trim().notEmpty().withMessage('Author cannot be empty'),
    body('genre').optional().trim().notEmpty().withMessage('Genre cannot be empty'),
    body('isbn').optional().trim().notEmpty().matches(/^\d{10,13}$/).withMessage('ISBN must be 10-13 digits'),
    body('totalCopies').optional().isInt({ min: 0 }).withMessage('Total copies must be a positive integer'),
    body('availableCopies').optional().isInt({ min: 0 }).withMessage('Available copies must be a non-negative integer'),
    body('borrowFee').optional().isFloat({ min: 0 }).withMessage('Borrow fee must be a positive number'),
    body('coverImage').optional().isString().withMessage('Cover image must be a string'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
const validateUserUpdate = [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('membershipType').optional().isIn(['standard', 'premium']).withMessage('Invalid membership type'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
const validateSignup = [
    body('name').trim().notEmpty().matches(/^[a-zA-Z\s]+$/).withMessage('Name must contain only letters and spaces'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/).withMessage('Password must be at least 8 characters long, include uppercase, lowercase, number, and special character (!@#$%^&*)'),
    body('role').optional().isIn(['user', 'admin']).withMessage('Role must be user or admin'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
const validateLogin = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
const validateRoleUpdate = [
    body('role').isIn(['user', 'admin']).withMessage('Role must be user or admin'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array() });
        }
        next();
    }
];
module.exports = {
    validateBookCreate,
    validateBookUpdate,
    validateUserUpdate,
    validateSignup,
    validateLogin,
    validateRoleUpdate
};
