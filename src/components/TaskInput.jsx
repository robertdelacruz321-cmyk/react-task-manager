import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // Import the navigator
import { TaskContext } from '../context/TaskContext';

const TaskInput = () => {
  const [text, setText] = useState('');
  const [date, setDate] = useState(''); // New state for date
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !date) return;
    
    addTask(text, date); // Pass both to Context
    navigate('/tasks');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
  <div className="input-group">
    <label>Task Name</label>
    <input 
      type="text" 
      placeholder="What needs to be done?" 
      value={text} 
      onChange={(e) => setText(e.target.value)} 
    />
  </div>

  <div className="input-group">
    <label>Set Date & Time</label>
    <input 
      type="datetime-local" 
      value={date} 
      onChange={(e) => setDate(e.target.value)} 
    />
  </div>
  
  <button type="submit" className="add-btn">CREATE TASK</button>
</form>
  );
};

export default TaskInput;