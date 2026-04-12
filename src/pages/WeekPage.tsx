import { format, parseISO } from 'date-fns';
import { tasks } from '../data/demoData';

export const WeekPage = () => (
  <section className="panel">
    <h2>Weekly planner</h2>
    <ul className="week-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <strong>{format(parseISO(task.date), 'EEE')}</strong>
          <span>{task.timeWindow}</span>
          <span>{task.title}</span>
        </li>
      ))}
    </ul>
  </section>
);
