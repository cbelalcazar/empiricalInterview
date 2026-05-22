import express, { Request, Response } from 'express';
import {
  completeTask,
  createTask,
  getAllTasks,
} from './controllers/task.controller';
import { errorHandler } from './middlewares/error.middleware';
import { validateCreateTask } from './middlewares/validation.middleware';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/tasks', getAllTasks);

app.post('/tasks', validateCreateTask, createTask);

app.patch('/tasks/:id/complete', completeTask);

// Basic health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
