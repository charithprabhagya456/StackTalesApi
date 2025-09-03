import { Response } from 'express';

export class ResponseHelper {
  public static success(res: Response, data: any, message: string = 'Success', statusCode: number = 200): void {
    res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  public static error(res: Response, message: string = 'Error', statusCode: number = 500, errors?: any[]): void {
    res.status(statusCode).json({
      success: false,
      message,
      errors
    });
  }

  public static paginated(
    res: Response,
    data: any[],
    page: number,
    limit: number,
    total: number,
    message: string = 'Success'
  ): void {
    res.status(200).json({
      success: true,
      message,
      data,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  }
}
