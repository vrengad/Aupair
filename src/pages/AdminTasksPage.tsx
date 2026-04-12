import { FormEvent, useState } from 'react';
import { tasks as demoTasks } from '../data/demoData';
import { Task } from '../types';

const emptyTask = {
  title: '',
  date: '',
  timeWindow: '',
  doneMeans: ''
};

export const AdminTasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>(demoTasks);
  const [draft, setDraft] = useState(emptyTask);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title || !draft.date || !draft.timeWindow || !draft.doneMeans) {
      return;
    }

    const task: Task = {
      id: `task-${crypto.randomUUID()}`,
      title: draft.title,
      description: draft.title,
      doneMeans: draft.doneMeans,
      date: draft.date,
      timeWindow: draft.timeWindow,
      priority: 'medium',
      category: 'misc',
      assignedTo: 'u-aupair-1',
      status: 'not_started',
      isRoutine: false,
      important: false,
      clarificationThread: []
    };

    setTasks((current) => [task, ...current]);
    setDraft(emptyTask);
  };

  return (
    <section className="stack">
      <article className="panel">
        <h2>Create / edit tasks</h2>
        <form className="stack" onSubmit={onSubmit}>
          <input placeholder="Task title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          <input type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} />
          <input placeholder="07:00–08:00" value={draft.timeWindow} onChange={(e) => setDraft({ ...draft, timeWindow: e.target.value })} />
          <textarea placeholder="Done means..." value={draft.doneMeans} onChange={(e) => setDraft({ ...draft, doneMeans: e.target.value })} />
          <button type="submit">Save task</button>
        </form>
      </article>

      <article className="panel">
        <h3>Recent tasks</h3>
        <ul className="stack">
          {tasks.slice(0, 6).map((task) => (
            <li key={task.id}>{task.title} ({task.date})</li>
          ))}
        </ul>
      </article>
    </section>
  );
};
