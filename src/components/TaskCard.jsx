import React from 'react';
import { useTasks } from '../context/TaskContext';
import { formatDate } from '../utils/helpers';

function TaskCard({ task, onEdit }) {
  const { toggleTask, deleteTask } = useTasks();

  const handleCheck = (e) => {
    e.stopPropagation();
    toggleTask(task.id);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(task);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) deleteTask(task.id);
  };

  return (
    <div className={`task-card ${task.completed ? 'done' : ''}`} onClick={() => onEdit(task)}>
      <div className="task-card-top">
        {/* Checkbox */}
        <button
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={handleCheck}
          title={task.completed ? 'Mark as active' : 'Mark as complete'}
          aria-label="Toggle completion"
        />

        {/* Title */}
        <div className="task-title">{task.title}</div>

        {/* Action buttons */}
        <div className="task-actions">
          <button className="btn-icon" onClick={handleEdit} title="Edit task">
            ✏️
          </button>
          <button className="btn-icon" onClick={handleDelete} title="Delete task">
            🗑️
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && <p className="task-desc">{task.description}</p>}

      {/* Footer: tags + date */}
      <div className="task-footer">
        <div className="task-tags">
          <span className={`task-tag priority-${task.priority}`}>{task.priority}</span>
          <span className="task-tag category-tag">{task.category}</span>
        </div>
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>
    </div>
  );
}

export default TaskCard;
