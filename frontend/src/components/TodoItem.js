import React, { useState } from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description || '',
    priority: todo.priority,
    dueDate: todo.dueDate ? todo.dueDate.split('T')[0] : ''
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
      dueDate: todo.dueDate ? todo.dueDate.split('T')[0] : ''
    });
  };

  const handleSave = async () => {
    if (!editData.title.trim()) return;
    
    await onUpdate(todo._id, {
      ...editData,
      completed: todo.completed
    });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const getPriorityClass = () => {
    switch (todo.priority) {
      case 'high': return 'priority-high';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  if (isEditing) {
    return (
      <div className="todo-item todo-item-editing">
        <div className="edit-form">
          <input
            type="text"
            name="title"
            value={editData.title}
            onChange={handleChange}
            className="edit-input edit-title"
            placeholder="Todo title"
            autoFocus
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            className="edit-input edit-description"
            placeholder="Description (optional)"
            rows="2"
          />
          <div className="edit-row">
            <select
              name="priority"
              value={editData.priority}
              onChange={handleChange}
              className="edit-select"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input
              type="date"
              name="dueDate"
              value={editData.dueDate}
              onChange={handleChange}
              className="edit-input edit-date"
            />
          </div>
          <div className="edit-actions">
            <button onClick={handleSave} className="btn-save">Save</button>
            <button onClick={handleCancel} className="btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="todo-content">
        <button
          className="checkbox-btn"
          onClick={() => onToggle(todo._id)}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          <span className="checkbox">
            {todo.completed && '✓'}
          </span>
        </button>
        
        <div className="todo-details">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && (
            <p className="todo-description">{todo.description}</p>
          )}
          <div className="todo-meta">
            <span className={`priority-badge ${getPriorityClass()}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
                📅 {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="todo-actions">
        <button
          onClick={handleEdit}
          className="action-btn edit-btn"
          aria-label="Edit todo"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          className="action-btn delete-btn"
          aria-label="Delete todo"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
