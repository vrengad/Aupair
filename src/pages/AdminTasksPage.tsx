import { FormEvent, useRef, useState } from 'react';
import { useApp } from '../store/AppContext';
import { Category, Priority, Task } from '../types';
import { statusLabel } from '../utils';

interface Draft {
  title: string;
  description: string;
  doneMeans: string;
  date: string;
  timeWindow: string;
  priority: Priority;
  category: Category;
  notes: string;
  isRoutine: boolean;
  important: boolean;
}

const emptyDraft: Draft = {
  title: '',
  description: '',
  doneMeans: '',
  date: '',
  timeWindow: '',
  priority: 'medium',
  category: 'misc',
  notes: '',
  isRoutine: false,
  important: false
};

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];
const CATEGORIES: Category[] = [
  'kids_routine', 'meals', 'school', 'cleaning',
  'laundry', 'activities', 'evening_routine', 'misc'
];

export const AdminTasksPage = () => {
  const { tasks, createTask, updateTask, deleteTask } = useApp();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const formRef = useRef<HTMLElement>(null);

  const set = (key: keyof Draft, value: Draft[typeof key]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const startEdit = (task: Task) => {
    setDraft({
      title: task.title,
      description: task.description,
      doneMeans: task.doneMeans,
      date: task.date,
      timeWindow: task.timeWindow,
      priority: task.priority,
      category: task.category,
      notes: task.notes ?? '',
      isRoutine: task.isRoutine,
      important: task.important
    });
    setEditingId(task.id);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setDraft(emptyDraft);
    setEditingId(null);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.title || !draft.date || !draft.timeWindow || !draft.doneMeans) return;

    const base = {
      title: draft.title,
      description: draft.description || draft.title,
      doneMeans: draft.doneMeans,
      date: draft.date,
      timeWindow: draft.timeWindow,
      priority: draft.priority,
      category: draft.category,
      notes: draft.notes || undefined,
      isRoutine: draft.isRoutine,
      important: draft.important,
      assignedTo: 'u-aupair-1'
    };

    if (editingId) {
      const existing = tasks.find((t) => t.id === editingId);
      if (existing) updateTask({ ...existing, ...base });
      setEditingId(null);
    } else {
      const newTask: Task = {
        ...base,
        id: `task-${crypto.randomUUID()}`,
        status: 'not_started',
        clarificationThread: []
      };
      createTask(newTask);
    }

    setDraft(emptyDraft);
  };

  return (
    <section className="stack">
      <article className="panel stack" ref={formRef}>
        <h2>{editingId ? 'Edit task' : 'Create task'}</h2>
        <form className="stack" onSubmit={onSubmit}>
          <label>
            Title *
            <input
              value={draft.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Task title"
              required
            />
          </label>
          <label>
            Description
            <input
              value={draft.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Short description"
            />
          </label>
          <label>
            Done means * (expected outcome)
            <textarea
              value={draft.doneMeans}
              onChange={(e) => set('doneMeans', e.target.value)}
              placeholder="What does a completed task look like?"
              rows={2}
              required
            />
          </label>
          <label>
            Date *
            <input
              type="date"
              value={draft.date}
              onChange={(e) => set('date', e.target.value)}
              required
            />
          </label>
          <label>
            Time window *
            <input
              value={draft.timeWindow}
              onChange={(e) => set('timeWindow', e.target.value)}
              placeholder="07:00–08:00"
              required
            />
          </label>
          <label>
            Priority
            <select
              value={draft.priority}
              onChange={(e) => set('priority', e.target.value as Priority)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
              ))}
            </select>
          </label>
          <label>
            Category
            <select
              value={draft.category}
              onChange={(e) => set('category', e.target.value as Category)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c.replace('_', ' ')}</option>
              ))}
            </select>
          </label>
          <label>
            Family note (optional)
            <input
              value={draft.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Special instructions for au pair"
            />
          </label>
          <div className="checkbox-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={draft.isRoutine}
                onChange={(e) => set('isRoutine', e.target.checked)}
              />
              Routine task
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={draft.important}
                onChange={(e) => set('important', e.target.checked)}
              />
              Mark as important
            </label>
          </div>
          <div className="actions">
            <button type="submit">{editingId ? 'Update task' : 'Save task'}</button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </article>

      <article className="panel stack">
        <h3>All tasks ({tasks.length})</h3>
        <ul className="stack">
          {tasks.map((task) => (
            <li key={task.id} className="admin-task-row">
              <div className="admin-task-info">
                <strong>{task.title}</strong>
                <span className="muted">{task.date} · {task.timeWindow}</span>
              </div>
              <span className="pill">{statusLabel[task.status]}</span>
              <div className="actions">
                <button className="btn-secondary" onClick={() => startEdit(task)}>
                  Edit
                </button>
                <button className="btn-danger" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
};
