import { addDays, format, isSameDay, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { statusColor } from '../utils';

export const WeekPage = () => {
  const { tasks } = useApp();

  const days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  return (
    <section className="panel stack">
      <h2>Weekly planner</h2>
      {days.map((day) => {
        const dayTasks = tasks
          .filter((t) => isSameDay(parseISO(t.date), day))
          .sort((a, b) => a.timeWindow.localeCompare(b.timeWindow));

        const isToday = isSameDay(day, new Date());

        return (
          <div key={day.toISOString()} className="week-day-group">
            <h3 className={isToday ? 'week-day-today' : ''}>
              {format(day, 'EEEE, d MMM')}
              {isToday && <span className="muted"> &nbsp;· Today</span>}
            </h3>
            {dayTasks.length === 0 ? (
              <p className="muted">No tasks</p>
            ) : (
              dayTasks.map((t) => (
                <Link key={t.id} to={`/task/${t.id}`} className="week-task-row">
                  <span
                    className="status-dot"
                    style={{ background: statusColor[t.status] }}
                  />
                  <span className="muted">{t.timeWindow}</span>
                  <span>{t.title}</span>
                </Link>
              ))
            )}
          </div>
        );
      })}
    </section>
  );
};
