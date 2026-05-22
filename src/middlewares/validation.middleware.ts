import { Request, Response, NextFunction } from 'express';
import { BadRequestError } from '../types/errors';

export const validateCreateTask = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    throw new BadRequestError(
      'Name is required and must be a non-empty string'
    );
  }

  next();
};
