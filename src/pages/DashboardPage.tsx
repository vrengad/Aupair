import { tasks } from '../data/demoData';
import { KpiCard } from '../components/KpiCard';
import { isOverdue } from '../utils';

export const DashboardPage = () => {
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const pending = tasks.filter((task) => ['not_started', 'in_progress'].includes(task.status)).length;
  const overdue = tasks.filter((task) => isOverdue(task)).length;
  const rate = Math.round((completed / tasks.length) * 100);

  return (
    <section className="stack">
      <h2>Admin dashboard</h2>
      <div className="kpi-grid">
        <KpiCard label="Today's total" value={tasks.length} />
        <KpiCard label="Completed" value={completed} />
        <KpiCard label="Pending" value={pending} />
        <KpiCard label="Overdue" value={overdue} />
        <KpiCard label="Completion" value={`${rate}%`} />
      </div>
      <article className="panel">
        <h3>Daily closing summary</h3>
        <p>Supportive summary: {completed} done, {pending} still pending. Follow up only where needed.</p>
      </article>
    </section>
  );
};
