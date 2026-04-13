import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { TaskStatus } from '../types';
import { statusColor, statusLabel } from '../utils';

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'not_started', label: 'Not started' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Done' },
  { value: 'skipped', label: 'Skip' },
  { value: 'needs_clarification', label: 'Need help' }
];

export const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, updateTask, addClarification } = useApp();

  const task = tasks.find((t) => t.id === id);

  const [completionNote, setCompletionNote] = useState(task?.completionNote ?? '');
  const [threadInput, setThreadInput] = useState('');

  useEffect(() => {
    setCompletionNote(task?.completionNote ?? '');
    setThreadInput('');
  }, [task?.id]);

  if (!task) {
    return (
      <section className="panel stack">
        <p>Task not found.</p>
        <button onClick={() => navigate(-1)}>Go back</button>
      </section>
    );
  }

  const setStatus = (status: TaskStatus) => {
    updateTask({
      ...task,
      status,
      completedAt: status === 'completed' ? new Date().toISOString() : task.completedAt
    });
  };

  const saveCompletionNote = () => {
    updateTask({ ...task, completionNote });
  };

  const sendClarification = () => {
    const msg = threadInput.trim();
    if (!msg) return;
    addClarification(task.id, msg);
    setThreadInput('');
  };

  return (
    <section className="stack">
      <article className="panel stack">
        <div className="task-detail-header">
          <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {task.important && <span className="badge-important">Important</span>}
            <span
              className="pill"
              style={{ background: statusColor[task.status] }}
            >
              {statusLabel[task.status]}
            </span>
          </div>
        </div>

        <h2>{task.title}</h2>
        <p className="muted">{task.timeWindow} &middot; {task.category.replace('_', ' ')}</p>
        <p>{task.description}</p>
        <p className="done-means"><strong>Done means:</strong> {task.doneMeans}</p>

        {task.notes && (
          <div className="note">
            <strong>Family note:</strong> {task.notes}
          </div>
        )}
      </article>

      <article className="panel stack">
        <h3>Status</h3>
        <div className="status-buttons">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`btn-status${task.status === opt.value ? ' active' : ''}`}
              onClick={() => setStatus(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {task.status === 'completed' && (
          <div className="stack">
            <label>
              Completion note
              <textarea
                value={completionNote}
                onChange={(e) => setCompletionNote(e.target.value)}
                placeholder="How did it go? Any notes for the family?"
                rows={3}
              />
            </label>
            <button onClick={saveCompletionNote}>Save note</button>
            {task.completedAt && (
              <p className="muted">
                Completed at {new Date(task.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
          </div>
        )}
      </article>

      <article className="panel stack">
        <h3>Clarification thread</h3>
        {task.clarificationThread.length === 0 ? (
          <p className="muted">No messages yet. Ask if anything is unclear.</p>
        ) : (
          <ul className="thread-list">
            {task.clarificationThread.map((msg, i) => (
              <li key={i} className="thread-msg">{msg}</li>
            ))}
          </ul>
        )}
        <div className="thread-input-row">
          <input
            value={threadInput}
            onChange={(e) => setThreadInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendClarification()}
            placeholder="Add a message or question..."
          />
          <button onClick={sendClarification}>Send</button>
        </div>
      </article>
    </section>
  );
};
