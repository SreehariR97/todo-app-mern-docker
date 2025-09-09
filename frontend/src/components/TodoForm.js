import React, { useState } from 'react';
import './TodoForm.css';

function TodoForm({ onAdd }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setIsSubmitting(true);
    const result = await onAdd(formData);
    
    if (result.success) {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: ''
      });
      setIsExpanded(false);
    }
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="todo-form-container">
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="form-row">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            className="form-input title-input"
            onFocus={() => setIsExpanded(true)}
            required
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={!formData.title.trim() || isSubmitting}
          >
            {isSubmitting ? 'Adding...' : 'Add Todo'}
          </button>
        </div>

        {isExpanded && (
          <div className="form-expanded">
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a description (optional)"
              className="form-input description-input"
              rows="3"
            />

            <div className="form-row-small">
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="dueDate">Due Date</label>
                <input
                  type="date"
                  id="dueDate"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="form-input date-input"
                />
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setIsExpanded(false);
                  setFormData({
                    ...formData,
                    description: '',
                    priority: 'medium',
                    dueDate: ''
                  });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

export default TodoForm;
