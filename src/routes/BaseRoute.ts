import { Router, Request, Response, NextFunction } from 'express';
import { BaseController } from '../controllers/BaseController';
import { Document } from 'mongoose';

export abstract class BaseRoute<T extends Document> {
  protected router: Router;
  protected controller: BaseController<T>;

  constructor(controller: BaseController<T>) {
    this.router = Router();
    this.controller = controller;
    this.initializeRoutes();
  }

  protected initializeRoutes(): void {
    this.router.get('/', this.controller.getAll);
    this.router.get('/:id', this.controller.getById);
    this.router.post('/', this.controller.create);
    this.router.put('/:id', this.controller.update);
    this.router.delete('/:id', this.controller.delete);
  }

  public getRouter(): Router {
    return this.router;
  }
}
