import classNames from 'classnames';
import DeleteIcon from '../../assets/icons/delete.svg?react';
import EditIcon from '../../assets/icons/edit.svg?react';
import { CircularProgressBar } from '../CircularProgressBar/CircularProgressBar';
import { Task, getPriorityText, getStatusText, } from '../../types/types';
import styles from './TaskCard.module.scss';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }: TaskCardProps) => {
  const { id, title, priority, status, progress } = task;

  const handleStatusClick = () => {
    onToggleStatus(id);
  };

  return (
    <div className={styles.taskCard}>
      <div className={styles.flex}>
        <span className={styles.taskTitle}>Задача</span>
        <span className={styles.task}>{title}</span>
      </div>
      <div className={styles.flex}>
        <span className={styles.priorityTitle}>Приоритет</span>
        <span className={classNames(
          styles.priority,
          styles[`priority--${priority}`]
        )}>
          {getPriorityText(priority)}
        </span>
      </div>
      <div className={styles.taskStatusWrapper}>
        <button className={classNames(
          styles.status,
          styles[`status--${status}`]
        )}
          onClick={handleStatusClick}
          title="Нажмите для изменения статуса"
        >
          {getStatusText(status)}
        </button>
      </div>
      <div className={styles.progress}>
        <CircularProgressBar
          strokeWidth={2}
          sqSize={24}
          percentage={progress}
        />
      </div>
      <div className={styles.actions}>
        <EditIcon 
          className={classNames(styles.mr20, styles.cp)} 
          onClick={() => onEdit(task)} 
        />
        <DeleteIcon 
          className={styles.cp} 
          onClick={() => onDelete(id)} 
        />
      </div>
    </div>
  );
};