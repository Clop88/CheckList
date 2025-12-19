import Add from '../../assets/icons/add.svg?react';
import { AddEditTaskModal } from '../AddEditTaskModal/AddEditTaskModal';
import { Button } from '../Button/Button';
import { DeleteModal } from '../DeleteModal/DeleteModal';
import { TaskCard } from '../TaskCard/TaskCard';
import { useTasks } from '../../hooks/useTasks';
import { TaskFormData } from '../../types/types';
import styles from './TodoList.module.scss';

export const TodoList = () => {
  const {
    tasks,
    isAddEditModalOpen,
    isDeleteModalOpen,
    editingTask,
    taskToDelete,
    addTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    openAddModal,
    openEditModal,
    openDeleteModal,
    closeModals,
  } = useTasks();

  const handleSubmit = (taskData: TaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  const handleDeleteConfirm = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete);
    }
  };

  return (
    <>
      <div className={styles.pageWrapper}>
        <div className={styles.topTitle}>
          <h2>Список задач</h2>
          <Button 
            title="Добавить задачу" 
            icon={<Add />} 
            onClick={openAddModal} 
          />
        </div>
        <div className={styles.taskContainer}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
              onToggleStatus={toggleTaskStatus}
            />
          ))}
        </div>
      </div>
      
      <AddEditTaskModal
        isOpen={isAddEditModalOpen}
        onClose={closeModals}
        onSubmit={handleSubmit}
        task={editingTask}
      />
      
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={closeModals}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};