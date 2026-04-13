import { useApp } from '../store/AppContext';
import { statusColor, statusLabel } from '../utils';

export const HistoryPage = () => {
  const { tasks } = useApp();

  const history = tasks
    .filter((t) => t.status === 'completed' || t.status === 'skipped')
    .sort((a, b) =>
      (b.completedAt ?? b.date).localeCompare(a.completedAt ?? a.date)
    );

  return (
    <section className="stack">
      <h2>History &amp; reports</h2>

      {history.length === 0 ? (
        <div className="panel">
          <p className="muted">No completed or skipped tasks yet.</p>
        </div>
      ) : (
        history.map((task) => (
          <article key={task.id} className="panel history-item stack">
            <div className="task-top-row">
              <strong>{task.title}</strong>
              <span
                className="pill"
                style={{ background: statusColor[task.status] }}
              >
                {statusLabel[task.status]}
              </span>
            </div>
            <p className="muted">
              {task.date} &middot; {task.timeWindow}
            </p>
            {task.completionNote && (
              <p className="done-means">{task.completionNote}</p>
            )}
          </article>
        ))
      )}
    </section>
  );
};
