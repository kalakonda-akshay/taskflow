/**
 * Utility helpers & constants for TaskFlow
 */

export const PRIORITIES = ['high', 'medium', 'low'];

export const CATEGORIES = [
  'Work',
  'Personal',
  'Shopping',
  'Health',
  'Finance',
  'Education',
  'Other',
];

export const STATUS_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export const PRIORITY_FILTERS = [
  { label: 'All', value: 'all' },
  { label: '🔴 High', value: 'high' },
  { label: '🟠 Medium', value: 'medium' },
  { label: '🟢 Low', value: 'low' },
];

/** Format a date string to a readable short form */
export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Get initials from a name (up to 2 chars) */
export function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Simple email validator */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Demo seed tasks for new users */
export function getSeedTasks(userId) {
  const now = new Date().toISOString();
  return [
    {
      id: 'seed-1',
      userId,
      title: 'Set up project repository',
      description: 'Initialize Git repo, create branch strategy, add .gitignore',
      priority: 'high',
      category: 'Work',
      completed: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-2',
      userId,
      title: 'Design system architecture',
      description: 'Plan component structure, state management, and routing',
      priority: 'high',
      category: 'Work',
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-3',
      userId,
      title: 'Write unit tests',
      description: 'Cover authentication flows and CRUD operations',
      priority: 'medium',
      category: 'Work',
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-4',
      userId,
      title: 'Weekly grocery run',
      description: 'Vegetables, milk, eggs, bread',
      priority: 'low',
      category: 'Shopping',
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
