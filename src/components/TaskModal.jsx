import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { CATEGORIES } from '../utils/helpers';

const EMPTY_FORM = { title: '', description: '', priority: 'medium', category: 'Work' };

function TaskModal({ task, onClose }) {
  const { addTask, updateTask } = useTasks();
  const isEdit = Boolean(task);

  const [form, setForm] = useState(
    isEdit
      ? { title: task.title, description: task.description, priority: task.priority, category: task.category }
      : EMPTY_FORM
  );
  const [error, setError] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const setPriority = (p) => setForm((f) => ({ ...f, priority: p }));

  const handleSubmit = () => {
    if (!form.title.trim()) { setError('Task title is required.'); return; }
    if (form.title.trim().length > 100) { setError('Title is too long (max 100 chars).'); return; }

    if (isEdit) {
      updateTask(task.id, form);
    } else {
      addTask(form);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {error && <div className="form-error">{error}</div>}

        {/* Title */}
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input
            className="form-input"
            placeholder="What needs to be done?"
            value={form.title}
            onChange={set('title')}
            autoFocus
            maxLength={100}
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-input form-textarea"
            placeholder="Add more details (optional)"
            value={form.description}
            onChange={set('description')}
            rows={3}
          />
        </div>

        {/* Priority */}
        <div className="form-group">
          <label className="form-label">Priority</label>
          <div className="priority-row">
            {['high', 'medium', 'low'].map((p) => (
              <button
                key={p}
                className={`priority-btn ${p} ${form.priority === p ? 'active' : ''}`}
                onClick={() => setPriority(p)}
                type="button"
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={set('category')}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-secondary btn-sm" style={{ background: 'var(--accent)', color: '#000', border: 'none', fontWeight: 700 }} onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
