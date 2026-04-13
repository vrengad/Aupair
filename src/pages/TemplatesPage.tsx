import { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Task, TaskStatus } from '../types';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const TemplatesPage = () => {
  const { templates, createTask } = useApp();
  const [applyDate, setApplyDate] = useState<Record<string, string>>({});
  const [applied, setApplied] = useState<Record<string, boolean>>({});

  const applyTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    const date = applyDate[templateId];
    if (!template || !date) return;

    const newTasks: Task[] = template.tasks.map((t) => ({
      ...t,
      id: `task-${crypto.randomUUID()}`,
      date,
      status: 'not_started' as TaskStatus,
      completionNote: undefined,
      completedAt: undefined,
      clarificationThread: [],
      templateId
    }));

    newTasks.forEach((task) => createTask(task));
    setApplied((prev) => ({ ...prev, [templateId]: true }));
    setTimeout(
      () => setApplied((prev) => ({ ...prev, [templateId]: false })),
      2000
    );
  };

  return (
    <section className="stack">
      <h2>Templates &amp; recurring routines</h2>

      {templates.map((template) => (
        <article key={template.id} className="panel stack">
          <div className="task-top-row">
            <strong>{template.name}</strong>
            <span className="pill">{template.routine}</span>
          </div>
          <p>{template.description}</p>
          <p className="muted">
            Days: {template.daysOfWeek.map((d) => DAY_NAMES[d]).join(', ')}
          </p>
          <p className="muted">
            {template.tasks.length} task{template.tasks.length !== 1 ? 's' : ''}
          </p>

          <details className="template-tasks">
            <summary className="muted">View tasks</summary>
            <ul className="stack" style={{ marginTop: '8px' }}>
              {template.tasks.map((t, i) => (
                <li key={i} className="done-means">
                  <strong>{t.title}</strong> — {t.timeWindow}
                </li>
              ))}
            </ul>
          </details>

          <div className="template-apply-row">
            <input
              type="date"
              value={applyDate[template.id] ?? ''}
              onChange={(e) =>
                setApplyDate((prev) => ({ ...prev, [template.id]: e.target.value }))
              }
            />
            <button
              onClick={() => applyTemplate(template.id)}
              disabled={!applyDate[template.id]}
            >
              {applied[template.id] ? 'Tasks created!' : 'Create tasks for date'}
            </button>
          </div>
        </article>
      ))}
    </section>
  );
};
