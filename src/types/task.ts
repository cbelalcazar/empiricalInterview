export type TaskStatus = 'pending' | 'processing' | 'completed';

export interface Task {
  id: string;
  name: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskDto {
  name: string;
}
