import { Link } from 'react-router-dom';
import { Task } from '../types';
import { statusColor, statusLabel } from '../utils';

type TaskCardProps = {
  task: Task;
  onStatusChange?: (id: string, status: Task['status']) => void;
};

export const TaskCard = ({ task, onStatusChange }: TaskCardProps) => (
  <article className="task-card" style={{ borderLeftColor: statusColor[task.status] }}>
    <div className="task-top-row">
      <Link to={`/task/${task.id}`} className="task-title-link">
        <strong>{task.title}</strong>
        {task.important && <span className="star-important" title="Important">★</span>}
      </Link>
      <div className="task-badges">
        <span className={`pill priority-${task.priority}`}>{task.priority}</span>
        <span className="pill">{statusLabel[task.status]}</span>
      </div>
    </div>

    <p>{task.description}</p>
    <p className="muted">{task.timeWindow}</p>
    <p className="done-means">Done means: {task.doneMeans}</p>

    {task.notes ? <p className="note">{task.notes}</p> : null}

    {onStatusChange && task.status !== 'completed' && task.status !== 'skipped' ? (
      <div className="actions">
        <button onClick={() => onStatusChange(task.id, 'completed')}>Done</button>
        <button
          className="btn-secondary"
          onClick={() => onStatusChange(task.id, 'in_progress')}
        >
          In progress
        </button>
        <button
          className="btn-secondary"
          onClick={() => onStatusChange(task.id, 'needs_clarification')}
        >
          Need help
        </button>
      </div>
    ) : null}

    {task.status === 'completed' && task.completionNote && (
      <p className="done-means">{task.completionNote}</p>
    )}
  </article>
);
