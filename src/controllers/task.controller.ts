import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { backgroundWorker } from '../workers/backgrounWorker';

export const getAllTasks = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tasks = taskService.getAll();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const createTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = taskService.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const completeTask = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const task = taskService.updateStatus(id as string, 'processing');

    backgroundWorker.processTask(id as string);

    res.json({
      message: 'Task processing',
      task,
    });
  } catch (error) {
    next(error);
  }
};
