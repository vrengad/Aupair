import { isSameDay, parseISO } from 'date-fns';
import { useMemo, useState } from 'react';
import { tasks as seedTasks } from '../data/demoData';
import { TaskCard } from '../components/TaskCard';
import { Task } from '../types';

export const TodayPage = () => {
  const [tasks, setTasks] = useState<Task[]>(seedTasks);

  const todayTasks = useMemo(
    () => tasks.filter((task) => isSameDay(parseISO(task.date), new Date())),
    [tasks]
  );

  const routine = todayTasks.filter((task) => task.isRoutine);
  const extra = todayTasks.filter((task) => !task.isRoutine);

  const onStatusChange = (id: string, status: Task['status']) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              status,
              completedAt: status === 'completed' ? new Date().toISOString() : task.completedAt
            }
          : task
      )
    );
  };

  return (
    <section className="stack">
      <div className="alert">Child note: Swimming bag needed on Wednesday.</div>
      <div className="panel">
        <h2>Today only</h2>
        <h3>Routine tasks</h3>
        <div className="stack">
          {routine.map((task) => (
            <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
          ))}
        </div>
        <h3>Extra tasks</h3>
        <div className="stack">
          {extra.map((task) => (
            <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
          ))}
        </div>
      </div>
    </section>
  );
};
