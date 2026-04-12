import { Task } from '../types';
import { statusColor, statusLabel } from '../utils';

type TaskCardProps = {
  task: Task;
  onStatusChange?: (id: string, status: Task['status']) => void;
};

export const TaskCard = ({ task, onStatusChange }: TaskCardProps) => (
  <article className="task-card" style={{ borderLeftColor: statusColor[task.status] }}>
    <div className="task-top-row">
      <strong>{task.title}</strong>
      <span className="pill">{statusLabel[task.status]}</span>
    </div>

    <p>{task.description}</p>
    <p className="muted">{task.timeWindow}</p>
    <p className="done-means">Done means: {task.doneMeans}</p>

    {task.notes ? <p className="note">📝 {task.notes}</p> : null}

    {onStatusChange ? (
      <div className="actions">
        <button onClick={() => onStatusChange(task.id, 'completed')}>Done</button>
        <button onClick={() => onStatusChange(task.id, 'needs_clarification')}>Need help</button>
      </div>
    ) : null}
  </article>
);
