import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';
import { getSeedTasks } from '../utils/helpers';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const { currentUser } = useAuth();
  const [allTasks, setAllTasks] = useLocalStorage('tf_tasks', []);

  // When a new user logs in for the first time, seed demo tasks
  useEffect(() => {
    if (!currentUser) return;
    const userHasTasks = allTasks.some((t) => t.userId === currentUser.id);
    if (!userHasTasks) {
      const seeds = getSeedTasks(currentUser.id);
      setAllTasks((prev) => [...prev, ...seeds]);
    }
  }, [currentUser?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Tasks belonging to the current user only */
  const tasks = currentUser
    ? allTasks.filter((t) => t.userId === currentUser.id)
    : [];

  /** Create a new task */
  const addTask = ({ title, description, priority, category }) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    const task = {
      id: uuidv4(),
      userId: currentUser.id,
      title: title.trim(),
      description: description?.trim() || '',
      priority: priority || 'medium',
      category: category || 'Other',
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setAllTasks((prev) => [task, ...prev]);
    return task;
  };

  /** Update an existing task */
  const updateTask = (id, updates) => {
    setAllTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
  };

  /** Toggle completed status */
  const toggleTask = (id) => {
    setAllTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      )
    );
  };

  /** Delete a task */
  const deleteTask = (id) => {
    setAllTasks((prev) => prev.filter((t) => t.id !== id));
  };

  /** Stats derived from current user's tasks */
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    active: tasks.filter((t) => !t.completed).length,
    high: tasks.filter((t) => t.priority === 'high' && !t.completed).length,
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, toggleTask, deleteTask, stats }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside TaskProvider');
  return ctx;
}
