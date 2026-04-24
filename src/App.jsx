import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { TaskProvider } from './context/TaskContext';
import './App.css';

function App() {
  return (
    <TaskProvider>
      <Router>
        <div className="app-wrapper">
          {/* Navigation Bar */}
          <nav className="nav-menu">
            <Link to="/">Add New Task</Link>
            <Link to="/tasks">View My List</Link>
          </nav>

          <header className="app-header">
            <h1>Task Dashboard</h1>
          </header>

          <main className="app-main">
            <Routes>
              {/* Page 1: Only the Input */}
              <Route path="/" element={<TaskInput />} />
              
              {/* Page 2: Only the List */}
              <Route path="/tasks" element={<TaskList />} />
            </Routes>
          </main>
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;