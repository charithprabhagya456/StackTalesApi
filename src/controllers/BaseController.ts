import { Request, Response, NextFunction } from 'express';
import { Model, Document } from 'mongoose';

export abstract class BaseController<T extends Document> {
  protected model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  // Get all documents with pagination
  public getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const skip = (page - 1) * limit;

      const [data, total] = await Promise.all([
        this.model.find().skip(skip).limit(limit).lean(),
        this.model.countDocuments()
      ]);

      res.status(200).json({
        success: true,
        data,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      next(error);
    }
  };

  // Get document by ID
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const data = await this.model.findById(id).lean();

      if (!data) {
        res.status(404).json({
          success: false,
          message: 'Document not found'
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

  // Create new document
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = await this.model.create(req.body);
      
      res.status(201).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  };

  // Update document by ID
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const data = await this.model.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
      ).lean();

      if (!data) {
        res.status(404).json({
          success: false,
          message: 'Document not found'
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

  // Delete document by ID
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const data = await this.model.findByIdAndDelete(id).lean();

      if (!data) {
        res.status(404).json({
          success: false,
          message: 'Document not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Document deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  };
}
