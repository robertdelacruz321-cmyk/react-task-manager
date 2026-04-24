import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';


const TaskList = () => {
    const { tasks, deleteTask } = useContext(TaskContext);

    return (
        <div className="task-list-page">
            <div className="list-header">
                <h2>Your Tasks</h2>
                <Link to="/" className="add-more-btn">+ Add New Task</Link>
            </div>

            {tasks.length === 0 ? (
                <div className="empty-state">
                    <p>Your list is empty. Start by adding a task!</p>
                    <Link to="/" className="cta-link">Go to Add Task</Link>
                </div>
            ) : (
                <ul className="task-items-container">
                    {tasks.map((task) => (
                        <li key={task.id} className="task-card">
                            <div className="task-info">
                                <strong className="task-title">{task.text}</strong>
                                <span className="task-date">
                                    {new Date(task.date).toLocaleString([], {
                                        dateStyle: 'medium',
                                        timeStyle: 'short'
                                    })}
                                </span>
                            </div>
                            <button className="delete-btn" onClick={() => deleteTask(task.id)}>✕</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TaskList;