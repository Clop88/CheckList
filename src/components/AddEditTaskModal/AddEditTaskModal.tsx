import { useState, useEffect } from 'react';
import classNames from 'classnames';
import Close from '../../assets/icons/close.svg?react';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Modal } from '../Modal/Modal';
import { Prioroty, Task, TaskFormData, getPriorityText } from '../../types/types';
import styles from './AddEditTaskModal.module.scss';

interface AddEditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: TaskFormData) => void;
  task?: Task | null;
}

export const AddEditTaskModal = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  task 
}: AddEditTaskModalProps) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    priority: Prioroty.MEDIUM,
  });
  const [selectedPriority, setSelectedPriority] = useState<Prioroty>(
    Prioroty.MEDIUM
  );

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        priority: task.priority,
      });
      setSelectedPriority(task.priority);
    } else {
      setFormData({
        title: '',
        priority: Prioroty.MEDIUM,
      });
      setSelectedPriority(Prioroty.MEDIUM);
    }
  }, [task]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePriorityClick = (priority: Prioroty) => {
    setSelectedPriority(priority);
    setFormData(prev => ({ ...prev, priority }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className={styles.addEditModal}>
          <div className={styles.flxBetween}>
            <span className={styles.modalTitle}>
              {task ? 'Редактировать задачу' : 'Добавить задачу'}
            </span>
            <Close className={styles.cp} onClick={onClose} />
          </div>
          <Input
            label="Задача"
            placeholder="Введите текст.."
            onChange={handleInputChange}
            name="title"
            value={formData.title}
          />
          <div className={styles.modalPriority}>
            <span>Приоритет</span>
            <ul className={styles.priorityButtons}>
              {Object.values(Prioroty).map((priority) => (
                <li
                  key={priority}
                  className={classNames(
                    styles[priority],
                    selectedPriority === priority && styles[`${priority}Selected`]
                  )}
                  onClick={() => handlePriorityClick(priority)}
                >
                  {getPriorityText(priority)}
                </li>
              ))}
            </ul>
          </div>
          <div className={classNames(styles.flxRight, styles.mt50)}>
            <Button 
              title={task ? 'Редактировать' : 'Добавить'} 
              onClick={handleSubmit}
              disabled={!formData.title.trim()}
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};