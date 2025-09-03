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
    /**
     * @swagger
     * /{resource}:
     *   get:
     *     summary: Get all {resource}
     *     tags: [Base]
     *     description: Retrieve a paginated list of all {resource}
     *     security:
     *       - BearerAuth: []
     *     parameters:
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Page number for pagination
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 10
     *         description: Number of items per page
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *         description: Search term for filtering
     *     responses:
     *       200:
     *         description: List retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   type: array
     *                   items:
     *                     type: object
     *                 pagination:
     *                   type: object
     *       401:
     *         description: Unauthorized - authentication required
     *       500:
     *         description: Internal server error
     */
    this.router.get('/', this.controller.getAll);

    /**
     * @swagger
     * /{resource}/{id}:
     *   get:
     *     summary: Get {resource} by ID
     *     tags: [Base]
     *     description: Retrieve a specific {resource} by their ID
     *     security:
     *       - BearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Resource ID
     *     responses:
     *       200:
     *         description: Resource retrieved successfully
     *       404:
     *         description: Resource not found
     *       401:
     *         description: Unauthorized - authentication required
     *       500:
     *         description: Internal server error
     */
    this.router.get('/:id', this.controller.getById);

    /**
     * @swagger
     * /{resource}:
     *   post:
     *     summary: Create new {resource}
     *     tags: [Base]
     *     description: Create a new {resource} item
     *     security:
     *       - BearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *     responses:
     *       201:
     *         description: Resource created successfully
     *       400:
     *         description: Bad request - validation error
     *       401:
     *         description: Unauthorized - authentication required
     *       500:
     *         description: Internal server error
     */
    this.router.post('/', this.controller.create);

    /**
     * @swagger
     * /{resource}/{id}:
     *   put:
     *     summary: Update {resource}
     *     tags: [Base]
     *     description: Update an existing {resource} item
     *     security:
     *       - BearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Resource ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *     responses:
     *       200:
     *         description: Resource updated successfully
     *       404:
     *         description: Resource not found
     *       401:
     *         description: Unauthorized - authentication required
     *       500:
     *         description: Internal server error
     */
    this.router.put('/:id', this.controller.update);

    /**
     * @swagger
     * /{resource}/{id}:
     *   delete:
     *     summary: Delete {resource}
     *     tags: [Base]
     *     description: Delete a {resource} item
     *     security:
     *       - BearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Resource ID
     *     responses:
     *       200:
     *         description: Resource deleted successfully
     *       404:
     *         description: Resource not found
     *       401:
     *         description: Unauthorized - authentication required
     *       500:
     *         description: Internal server error
     */
    this.router.delete('/:id', this.controller.delete);
  }

  public getRouter(): Router {
    return this.router;
  }
}
