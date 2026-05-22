import { PENDING_STATUS } from '../constants/constants';
import { v4 as uuid4 } from 'uuid';
import { CreateTaskDto, Task, TaskStatus } from '../types/task';

class TaskService {
  private tasks = new Map<string, Task>();

  getAll(): Task[] {
    return Array.from(this.tasks.values());
  }

  getById(id: string): Task {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error('Not found'); // TODO --- create an abstract error class
    }
    return task;
  }

  create(dto: CreateTaskDto): Task {
    const newTask: Task = {
      id: uuid4(),
      name: dto.name,
      status: PENDING_STATUS,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.set(newTask.id, newTask);
    return newTask;
  }

  updateStatus(id: string, status: TaskStatus): Task {
    const task = this.getById(id);
    task.status = status;
    task.updatedAt = new Date();
    return task;
  }
}

export const taskService = new TaskService();
