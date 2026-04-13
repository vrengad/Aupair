import { createContext, ReactNode, useContext, useEffect, useReducer } from 'react';
import { tasks as demoTasks, templates as demoTemplates } from '../data/demoData';
import { Task, TaskTemplate } from '../types';

// ─── State ────────────────────────────────────────────────────────────────────

interface AppState {
  tasks: Task[];
  templates: TaskTemplate[];
}

// ─── Actions ──────────────────────────────────────────────────────────────────

type AppAction =
  | { type: 'CREATE_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'ADD_CLARIFICATION'; payload: { taskId: string; message: string } }
  | { type: 'CREATE_TASKS_FROM_TEMPLATE'; payload: Task[] };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'CREATE_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t))
      };

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case 'ADD_CLARIFICATION':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId
            ? { ...t, clarificationThread: [...t.clarificationThread, action.payload.message] }
            : t
        )
      };

    case 'CREATE_TASKS_FROM_TEMPLATE':
      return { ...state, tasks: [...state.tasks, ...action.payload] };

    default:
      return state;
  }
}

// ─── Persistence ──────────────────────────────────────────────────────────────

const STORAGE_KEY = 'aupair_app_state';

function initState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    // ignore parse errors
  }
  return { tasks: demoTasks, templates: demoTemplates };
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppContextValue {
  tasks: Task[];
  templates: TaskTemplate[];
  createTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addClarification: (taskId: string, message: string) => void;
  createTasksFromTemplate: (tasks: Task[]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value: AppContextValue = {
    tasks: state.tasks,
    templates: state.templates,
    createTask: (task) => dispatch({ type: 'CREATE_TASK', payload: task }),
    updateTask: (task) => dispatch({ type: 'UPDATE_TASK', payload: task }),
    deleteTask: (id) => dispatch({ type: 'DELETE_TASK', payload: id }),
    addClarification: (taskId, message) =>
      dispatch({ type: 'ADD_CLARIFICATION', payload: { taskId, message } }),
    createTasksFromTemplate: (tasks) =>
      dispatch({ type: 'CREATE_TASKS_FROM_TEMPLATE', payload: tasks })
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
