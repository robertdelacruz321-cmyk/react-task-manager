import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useContext(TaskContext);
  return (
    <div className="task-item">
      {/* ... your JSX ... */}
    </div>
  );
}; // <-- Make sure this bracket is CLOSED

export default TaskItem; // <-- This MUST be outside the brackets