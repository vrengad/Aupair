import { tasks } from '../data/demoData';

export const HistoryPage = () => (
  <section className="panel">
    <h2>History & reports</h2>
    <ul className="stack">
      {tasks.map((task) => (
        <li key={task.id} className="history-row">
          <strong>{task.title}</strong> — {task.status}
        </li>
      ))}
    </ul>
  </section>
);
