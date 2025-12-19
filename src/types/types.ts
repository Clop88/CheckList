export enum Prioroty {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum Status {
  TODO = 'todo',
  PROGRESS = 'progress',
  DONE = 'done',
}

export type Task = {
  id: string;
  title: string;
  priority: Prioroty;
  status: Status;
  progress: number;
};

export type TaskFormData = {
  title: string;
  priority: Prioroty; 
};


export const getPriorityText = (priority: Prioroty): string => {
  switch (priority) {
    case Prioroty.HIGH:
      return 'Высокий';
    case Prioroty.MEDIUM:
      return 'Средний';
    case Prioroty.LOW:
      return 'Низкий';
    default:
      return priority;
  }
};

export const getStatusText = (status: Status): string => {
  switch (status) {
    case Status.TODO:
      return 'Сделать';
    case Status.PROGRESS:
      return 'В прогрессе';
    case Status.DONE:
      return 'Сделано';
    default:
      return status;
  }
};

export const getNextStatus = (currentStatus: Status): Status => {
  switch (currentStatus) {
    case Status.TODO:
      return Status.PROGRESS;
    case Status.PROGRESS:
      return Status.DONE;
    case Status.DONE:
      return Status.TODO;
    default:
      return Status.TODO;
  }
};

export const getProgressByStatus = (status: Status): number => {
  switch (status) {
    case Status.TODO:
      return 0;
    case Status.PROGRESS:
      return 50;
    case Status.DONE:
      return 100;
    default:
      return 0;
  }
};