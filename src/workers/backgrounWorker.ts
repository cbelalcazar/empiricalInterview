import { taskService } from '../services/task.service';

class BackgroundWorker {
  async processTask(taskId: string) {
    console.log(`
            [Worker] initiating process
        `);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    try {
      taskService.updateStatus(taskId, 'completed');
      console.log(`
            [Worker] process succesfully
        `);
    } catch (error) {
      console.log(`
        [Worker] error in worker
    `);
    }
  }
}

export const backgroundWorker = new BackgroundWorker();
