import { Prioroty, Status, Task } from '../types/types';

export const taskList: Array<Task> = [
  {
    id: '01',
    title: 'Выучить React state',
    priority: Prioroty.HIGH, 
    status: Status.TODO,
    progress: 0,
  },
  {
    id: '02',
    title: 'Читать книгу',
    priority: Prioroty.LOW, 
    status: Status.DONE,
    progress: 100,
  },
  {
    id: '03',
    title: 'Сходить в магазин',
    priority: Prioroty.MEDIUM, 
    status: Status.PROGRESS,
    progress: 50,
  },
  {
    id: '04',
    title: 'Заплатить за квартиру',
    priority: Prioroty.HIGH, 
    status: Status.DONE,
    progress: 100,
  },
  {
    id: '05',
    title: 'Написать статью',
    priority: Prioroty.MEDIUM, 
    status: Status.PROGRESS,
    progress: 50,
  },
];