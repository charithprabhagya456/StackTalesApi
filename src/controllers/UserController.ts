import { Request, Response, NextFunction } from 'express';
import { BaseController } from './BaseController';
import { User, IUser } from '../models/User';

export class UserController extends BaseController<IUser> {
  constructor() {
    super(User);
  }

  // Custom method for user registration
  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, username, password, firstName, lastName } = req.body;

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

      // Create new user (password should be hashed in production)
      const user = await User.create({
        email,
        username,
        password, // In production, hash this password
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
        }
      });
    } catch (error) {
      next(error);
    }
  };

  // Custom method for user login
  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;

      // Find user by email
      const user = await User.findOne({ email }).select('+password');

      if (!user || user.password !== password) { // In production, compare hashed passwords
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
        }
      });
    } catch (error) {
      next(error);
    }
  };
}
