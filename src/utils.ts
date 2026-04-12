import { isBefore, parseISO } from 'date-fns';
import { Task, TaskStatus } from './types';

export const statusLabel: Record<TaskStatus, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  completed: 'Completed',
  skipped: 'Skipped',
  needs_clarification: 'Needs clarification'
};

export const statusColor: Record<TaskStatus, string> = {
  not_started: '#E8EDF3',
  in_progress: '#DCECFB',
  completed: '#DFF3E3',
  skipped: '#F3EBDD',
  needs_clarification: '#FDE2E2'
};

export const isOverdue = (task: Task) => task.status !== 'completed' && isBefore(parseISO(task.date), new Date());
