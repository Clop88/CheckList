import { Prioroty, Status } from '../types/types';

export const PRIORITY_OPTIONS = [
  { value: Prioroty.HIGH, label: 'Высокий' },
  { value: Prioroty.MEDIUM, label: 'Средний' },
  { value: Prioroty.LOW, label: 'Низкий' },
];

export const STATUS_OPTIONS = [
  { value: Status.TODO, label: 'Сделать' },
  { value: Status.PROGRESS, label: 'В прогрессе' },
  { value: Status.DONE, label: 'Сделано' },
];

export const DEFAULT_TASK_FORM: {
  title: string;
  priority: Prioroty;
} = {
  title: '',
  priority: Prioroty.MEDIUM,
};