import { useState, useCallback } from 'react';
import { Task, Status, TaskFormData, getNextStatus, getProgressByStatus } from '../types/types';
import { taskList as initialTasks } from '../serverData/taskList';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const generateId = () => {
    return Date.now().toString();
  };

  const addTask = useCallback((taskData: TaskFormData) => {
    const newTask: Task = {
      id: generateId(),
      title: taskData.title,
      priority: taskData.priority,
      status: Status.TODO,
      progress: 0,
    };
    
    setTasks(prev => [newTask, ...prev]);
    setIsAddEditModalOpen(false);
    setEditingTask(null);
  }, []);

  const updateTask = useCallback((id: string, taskData: TaskFormData) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...taskData }
        : task
    ));
    setIsAddEditModalOpen(false);
    setEditingTask(null);
  }, []);

const toggleTaskStatus = useCallback((id: string) => {
  setTasks(prev => prev.map(task => {
    if (task.id === id) {
      const nextStatus = getNextStatus(task.status);
      return {
        ...task,
        status: nextStatus,
        progress: getProgressByStatus(nextStatus),
      };
    }
    return task;
  }));
}, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  }, []);

  const openAddModal = useCallback(() => {
    setEditingTask(null);
    setIsAddEditModalOpen(true);
  }, []);

  const openEditModal = useCallback((task: Task) => {
    setEditingTask(task);
    setIsAddEditModalOpen(true);
  }, []);

  const openDeleteModal = useCallback((id: string) => {
    setTaskToDelete(id);
    setIsDeleteModalOpen(true);
  }, []);

  const closeModals = useCallback(() => {
    setIsAddEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setEditingTask(null);
    setTaskToDelete(null);
  }, []);

  return {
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
  };
};