import { Request, Response, NextFunction } from 'express';
import { BaseController } from './BaseController';
import { User, IUser } from '../models/User';
import { hashPassword, comparePassword, validatePasswordStrength } from '../utils/password';

export class UserController extends BaseController<IUser> {
  constructor() {
    super(User);
  }

  /**
   * @swagger
   * components:
   *   schemas:
   *     UserRegistration:
   *       type: object
   *       required:
   *         - email
   *         - username
   *         - password
   *       properties:
   *         email:
   *           type: string
   *           format: email
   *           description: User email address
   *           example: "user@example.com"
   *         username:
   *           type: string
   *           minLength: 3
   *           maxLength: 30
   *           description: Unique username
   *           example: "johndoe"
   *         password:
   *           type: string
   *           minLength: 8
   *           description: User password (must be at least 8 characters with uppercase, lowercase, number, and special character)
   *           example: "SecurePass123!"
   *         firstName:
   *           type: string
   *           maxLength: 50
   *           description: User first name
   *           example: "John"
   *         lastName:
   *           type: string
   *           maxLength: 50
   *           description: User last name
   *           example: "Doe"
   */

  // Custom method for user registration
  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, username, password, firstName, lastName } = req.body;

      // Validate password strength
      const passwordValidation = validatePasswordStrength(password);
      if (!passwordValidation.isValid) {
        res.status(400).json({
          success: false,
          message: 'Password does not meet security requirements',
          errors: passwordValidation.errors
        });
        return;
      }

      // Check if user already exists
      const existingUser = await User.findOne({
        $or: [{ email }, { username }]
      });

      if (existingUser) {
        res.status(400).json({
          success: false,
          message: 'User with this email or username already exists'
        });
        return;
      }

      // Hash the password before saving
      const hashedPassword = await hashPassword(password);

      // Create new user with hashed password
      const user = await User.create({
        email,
        username,
        password: hashedPassword,
        firstName,
        lastName
      });

      res.status(201).json({
        success: true,
        data: {
          id: user._id,
          email: user.email,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName
        },
        message: 'User registered successfully'
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * @swagger
   * components:
   *   schemas:
   *     UserLogin:
   *       type: object
   *       required:
   *         - email
   *         - password
   *       properties:
   *         email:
   *           type: string
   *           format: email
   *           description: User email address
   *           example: "user@example.com"
   *         password:
   *           type: string
   *           description: User password
   *           example: "SecurePass123!"
   */

  // Custom method for user login
  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;

      // Find user by email and include password field
      const user = await User.findOne({ email }).select('+password');

      if (!user) {
        res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
        return;
      }

      // Compare password with hashed password
      const isPasswordValid = await comparePassword(password, user.password);

      if (!isPasswordValid) {
        res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
        return;
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      res.status(200).json({
        success: true,
        data: {
          id: user._id,
          email: user.email,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          lastLogin: user.lastLogin
        },
        message: 'Login successful'
      });
    } catch (error) {
      next(error);
    }
  };

  // Override the create method to ensure passwords are hashed
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { password, ...userData } = req.body;

      if (password) {
        // Validate password strength
        const passwordValidation = validatePasswordStrength(password);
        if (!passwordValidation.isValid) {
          res.status(400).json({
            success: false,
            message: 'Password does not meet security requirements',
            errors: passwordValidation.errors
          });
          return;
        }

        // Hash the password
        const hashedPassword = await hashPassword(password);
        userData.password = hashedPassword;
      }

      // Create the user with hashed password
      const data = await User.create(userData);
      
      res.status(201).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  };

  // Override the update method to handle password updates
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { password, ...updateData } = req.body;

      if (password) {
        // Validate password strength
        const passwordValidation = validatePasswordStrength(password);
        if (!passwordValidation.isValid) {
          res.status(400).json({
            success: false,
            message: 'Password does not meet security requirements',
            errors: passwordValidation.errors
          });
          return;
        }

        // Hash the new password
        const hashedPassword = await hashPassword(password);
        updateData.password = hashedPassword;
      }

      // Update the user
      const data = await User.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      ).lean();

      if (!data) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  };
}
