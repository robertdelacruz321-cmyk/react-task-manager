/**
 * TASK CONTEXT
 * Manages the global state for our tasks, including saving to
 * and loading from the browser's localStorage.
 */
import React, { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = React.useState([]);

  const addTask = (text, date) => {
  setTasks([...tasks, { 
    id: Date.now(), 
    text: text, 
    date: date // Store the date here
  }]);
};

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

  // ... (Other functions)