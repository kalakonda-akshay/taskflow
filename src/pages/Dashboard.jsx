import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import FilterBar from '../components/FilterBar';

const DEFAULT_FILTERS = { search: '', status: 'all', priority: 'all' };

function Dashboard() {
  const { tasks, stats } = useTasks();
  const { currentUser } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  /** Derived: filtered task list */
  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const q = filters.search.toLowerCase();
      if (q && !t.title.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q)) return false;
      if (filters.status === 'active' && t.completed) return false;
      if (filters.status === 'completed' && !t.completed) return false;
      if (filters.priority !== 'all' && t.priority !== filters.priority) return false;
      return true;
    });
  }, [tasks, filters]);

  const openAdd = () => { setEditTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditTask(null); };

  const completedPct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <>
      <div className="dashboard">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Tasks</h1>
            <p className="dashboard-subtitle">
              Hello, {currentUser?.name?.split(' ')[0]} 👋 — here's what's on your plate.
            </p>
          </div>
          <button className="btn-add" onClick={openAdd}>
            <span style={{ fontSize: '18px', lineHeight: 1 }}>+</span>
            New Task
          </button>
        </div>

        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-card accent">
            <div className="stat-label">Total</div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-bar-fill" style={{ width: '100%' }} />
          </div>
          <div className="stat-card blue">
            <div className="stat-label">Active</div>
            <div className="stat-value">{stats.active}</div>
            <div className="stat-bar-fill" style={{ width: stats.total ? `${(stats.active / stats.total) * 100}%` : '0%' }} />
          </div>
          <div className="stat-card green">
            <div className="stat-label">Done</div>
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-bar-fill" style={{ width: `${completedPct}%` }} />
          </div>
          <div className="stat-card red">
            <div className="stat-label">Urgent</div>
            <div className="stat-value">{stats.high}</div>
            <div className="stat-bar-fill" style={{ width: stats.active ? `${(stats.high / stats.active) * 100}%` : '0%' }} />
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar filters={filters} onChange={setFilters} />

        {/* Task count */}
        <div className="tasks-header">
          <span className="tasks-count">
            {filtered.length} / {tasks.length} tasks
          </span>
          {(filters.search || filters.status !== 'all' || filters.priority !== 'all') && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Task Grid */}
        <div className="task-grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <div className="empty-title">
                {tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}
              </div>
              <p className="empty-desc">
                {tasks.length === 0
                  ? 'Click "New Task" to get started.'
                  : 'Try adjusting your filters or search query.'}
              </p>
            </div>
          ) : (
            filtered.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={openEdit} />
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && <TaskModal task={editTask} onClose={closeModal} />}
    </>
  );
}

export default Dashboard;
