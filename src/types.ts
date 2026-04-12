export type Role = 'admin' | 'aupair';

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'skipped'
  | 'needs_clarification';

export type Priority = 'low' | 'medium' | 'high';

export type Category =
  | 'kids_routine'
  | 'meals'
  | 'school'
  | 'cleaning'
  | 'laundry'
  | 'activities'
  | 'evening_routine'
  | 'misc';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  locale: 'en' | 'nl';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  doneMeans: string;
  date: string;
  timeWindow: string;
  priority: Priority;
  category: Category;
  assignedTo: string;
  status: TaskStatus;
  isRoutine: boolean;
  important: boolean;
  notes?: string;
  completionNote?: string;
  completedAt?: string;
  clarificationThread: string[];
  templateId?: string;
}

export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  daysOfWeek: number[];
  routine: 'morning' | 'afternoon' | 'evening' | 'mixed';
  tasks: Omit<Task, 'id' | 'date' | 'status' | 'completionNote' | 'completedAt' | 'clarificationThread'>[];
}
