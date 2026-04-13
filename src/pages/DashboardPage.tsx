import { isSameDay, parseISO } from 'date-fns';
import { KpiCard } from '../components/KpiCard';
import { useApp } from '../store/AppContext';
import { isOverdue } from '../utils';

export const DashboardPage = () => {
  const { tasks } = useApp();

  const todayTasks = tasks.filter((t) => isSameDay(parseISO(t.date), new Date()));
  const todayCompleted = todayTasks.filter((t) => t.status === 'completed').length;
  const todayPending = todayTasks.filter((t) =>
    t.status === 'not_started' || t.status === 'in_progress'
  ).length;
  const todayRate =
    todayTasks.length > 0 ? Math.round((todayCompleted / todayTasks.length) * 100) : 0;

  const allCompleted = tasks.filter((t) => t.status === 'completed').length;
  const allPending = tasks.filter((t) =>
    t.status === 'not_started' || t.status === 'in_progress'
  ).length;
  const allOverdue = tasks.filter((t) => isOverdue(t)).length;
  const allRate =
    tasks.length > 0 ? Math.round((allCompleted / tasks.length) * 100) : 0;

  return (
    <section className="stack">
      <h2>Admin dashboard</h2>

      <article className="panel stack">
        <h3>Today</h3>
        <div className="kpi-grid">
          <KpiCard label="Total tasks" value={todayTasks.length} />
          <KpiCard label="Completed" value={todayCompleted} />
          <KpiCard label="Pending" value={todayPending} />
          <KpiCard label="Completion rate" value={`${todayRate}%`} />
        </div>
      </article>

      <article className="panel stack">
        <h3>Overall</h3>
        <div className="kpi-grid">
          <KpiCard label="All tasks" value={tasks.length} />
          <KpiCard label="Completed" value={allCompleted} />
          <KpiCard label="Pending" value={allPending} />
          <KpiCard label="Overdue" value={allOverdue} />
          <KpiCard label="Completion rate" value={`${allRate}%`} />
        </div>
      </article>

      <article className="panel stack">
        <h3>Daily closing summary</h3>
        <p>
          {todayCompleted > 0
            ? `${todayCompleted} task${todayCompleted > 1 ? 's' : ''} completed today.`
            : 'No tasks completed yet today.'}{' '}
          {todayPending > 0
            ? `${todayPending} still pending.`
            : 'All done for today!'}{' '}
          {allOverdue > 0 ? `${allOverdue} overdue — follow up only if needed.` : ''}
        </p>
      </article>
    </section>
  );
};
