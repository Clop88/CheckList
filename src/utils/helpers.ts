import { Prioroty, Status } from '../types';

export const calculateProgress = (status: Status): number => {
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


export const getPriorityOptions = () => {
  return Object.values(Prioroty).map(priority => ({
    value: priority,
    label: getPriorityText(priority),
  }));
};