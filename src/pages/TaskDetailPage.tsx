import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { tasks } from '../data/demoData';

export const TaskDetailPage = () => {
  const { id } = useParams();
  const task = useMemo(() => tasks.find((item) => item.id === id), [id]);

  if (!task) {
    return <section className="panel">Task not found.</section>;
  }

  return (
    <section className="panel stack">
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p><strong>Time:</strong> {task.timeWindow}</p>
      <p><strong>Done means:</strong> {task.doneMeans}</p>
      <p><strong>Family note:</strong> {task.notes ?? 'No note'}</p>
      <div>
        <h3>Clarification thread</h3>
        <ul>
          {task.clarificationThread.length === 0 ? <li>No clarifications yet.</li> : task.clarificationThread.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
};
