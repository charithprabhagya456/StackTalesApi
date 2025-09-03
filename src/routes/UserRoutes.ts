import { Router } from 'express';
import { BaseRoute } from './BaseRoute';
import { UserController } from '../controllers/UserController';
import { IUser } from '../models/User';

export class UserRoutes extends BaseRoute<IUser> {
  constructor() {
    super(new UserController());
    this.initializeCustomRoutes();
  }

  private initializeCustomRoutes(): void {
    const userController = this.controller as UserController;
    
    // Custom routes
    this.router.post('/register', userController.register);
    this.router.post('/login', userController.login);
  }
}
