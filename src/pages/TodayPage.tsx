import { format, isSameDay, parseISO } from 'date-fns';
import { useMemo } from 'react';
import { TaskCard } from '../components/TaskCard';
import { useApp } from '../store/AppContext';
import { Task } from '../types';

export const TodayPage = () => {
  const { tasks, updateTask } = useApp();

  const todayTasks = useMemo(
    () => tasks.filter((task) => isSameDay(parseISO(task.date), new Date())),
    [tasks]
  );

  const routine = todayTasks.filter((task) => task.isRoutine);
  const extra = todayTasks.filter((task) => !task.isRoutine);

  const importantNotes = todayTasks
    .filter((t) => t.important && t.notes)
    .map((t) => t.notes as string);

  const completed = todayTasks.filter((t) => t.status === 'completed').length;

  const onStatusChange = (id: string, status: Task['status']) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    updateTask({
      ...task,
      status,
      completedAt: status === 'completed' ? new Date().toISOString() : task.completedAt
    });
  };

  return (
    <section className="stack">
      {importantNotes.length > 0 && (
        <div className="alert">
          <strong>Today&rsquo;s notes:</strong> {importantNotes.join(' · ')}
        </div>
      )}

      <div className="panel">
        <div className="today-header">
          <h2>Today &mdash; {format(new Date(), 'EEEE, d MMM')}</h2>
          <span className="muted">
            {completed}/{todayTasks.length} done
          </span>
        </div>

        <h3>Routine tasks</h3>
        <div className="stack">
          {routine.length === 0 ? (
            <p className="muted">No routine tasks today.</p>
          ) : (
            routine.map((task) => (
              <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
            ))
          )}
        </div>

        <h3>Extra requests</h3>
        <div className="stack">
          {extra.length === 0 ? (
            <p className="muted">No extra requests today.</p>
          ) : (
            extra.map((task) => (
              <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
            ))
          )}
        </div>

        {todayTasks.length === 0 && (
          <p className="muted">No tasks scheduled for today.</p>
        )}
      </div>
    </section>
  );
};
