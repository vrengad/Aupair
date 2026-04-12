import { addDays, format, startOfWeek } from 'date-fns';
import { Task, TaskTemplate, User } from '../types';

const monday = startOfWeek(new Date(), { weekStartsOn: 1 });
const d = (offset: number) => format(addDays(monday, offset), 'yyyy-MM-dd');

export const users: User[] = [
  { id: 'u-admin-1', fullName: 'Sam Family', email: 'family@example.com', role: 'admin', locale: 'en' },
  { id: 'u-aupair-1', fullName: 'Mila Au Pair', email: 'aupair@example.com', role: 'aupair', locale: 'en' }
];

export const templates: TaskTemplate[] = [
  {
    id: 'tpl-school-day',
    name: 'School Day Routine',
    description: 'Standard weekday care and home support.',
    daysOfWeek: [1, 2, 3, 4, 5],
    routine: 'mixed',
    tasks: [
      {
        title: 'Morning prep and wake kids',
        description: 'Wake children, dress them, and prep school bags.',
        doneMeans: 'Kids dressed, teeth brushed, bags packed near door.',
        timeWindow: '06:45–07:30',
        priority: 'high',
        category: 'kids_routine',
        assignedTo: 'u-aupair-1',
        isRoutine: true,
        important: true,
        notes: 'Check spare clothes in each backpack.'
      }
    ]
  },
  {
    id: 'tpl-swim-day',
    name: 'Swimming Lesson Day',
    description: 'After-school swim logistics.',
    daysOfWeek: [3],
    routine: 'afternoon',
    tasks: [
      {
        title: 'Pack swimming bag',
        description: 'Towel, goggles, swimsuit, snack, water bottle.',
        doneMeans: 'Bag is complete and by hallway by 14:00.',
        timeWindow: '13:15–14:00',
        priority: 'high',
        category: 'activities',
        assignedTo: 'u-aupair-1',
        isRoutine: true,
        important: true,
        notes: 'Bring extra hair ties.'
      }
    ]
  }
];

export const tasks: Task[] = [
  {
    id: 't1',
    title: 'Prepare breakfast',
    description: 'Fruit, yogurt, toast for kids.',
    doneMeans: 'Table set and breakfast served before 07:45.',
    date: d(0),
    timeWindow: '07:00–07:45',
    priority: 'high',
    category: 'meals',
    assignedTo: 'u-aupair-1',
    status: 'completed',
    isRoutine: true,
    important: false,
    completionNote: 'Kids ate half toast, full yogurt.',
    completedAt: `${d(0)}T07:43:00Z`,
    clarificationThread: []
  },
  {
    id: 't2',
    title: 'School drop-off',
    description: 'Walk kids to school gate and confirm hand-off.',
    doneMeans: 'Both children checked in at gate by 08:30.',
    date: d(0),
    timeWindow: '08:00–08:30',
    priority: 'high',
    category: 'school',
    assignedTo: 'u-aupair-1',
    status: 'in_progress',
    isRoutine: true,
    important: true,
    notes: 'One child has art supplies today.',
    clarificationThread: ['Can I leave stroller at school office?']
  },
  {
    id: 't3',
    title: 'Tidy play area',
    description: 'Reset living room and toy bins.',
    doneMeans: 'Toys in bins, books stacked, floor clear.',
    date: d(0),
    timeWindow: '11:30–12:00',
    priority: 'medium',
    category: 'cleaning',
    assignedTo: 'u-aupair-1',
    status: 'not_started',
    isRoutine: true,
    important: false,
    clarificationThread: []
  },
  {
    id: 't4',
    title: 'Fold laundry',
    description: 'Kids clothes from dryer, place in room baskets.',
    doneMeans: 'Two baskets folded and sorted by child.',
    date: d(1),
    timeWindow: '13:00–14:00',
    priority: 'low',
    category: 'laundry',
    assignedTo: 'u-aupair-1',
    status: 'not_started',
    isRoutine: true,
    important: false,
    clarificationThread: []
  },
  {
    id: 't5',
    title: 'Pack swimming bag',
    description: 'Ready for lesson after pickup.',
    doneMeans: 'Swim bag by the front door with snack included.',
    date: d(2),
    timeWindow: '13:15–14:00',
    priority: 'high',
    category: 'activities',
    assignedTo: 'u-aupair-1',
    status: 'not_started',
    isRoutine: false,
    important: true,
    notes: 'Swimming day special request.',
    templateId: 'tpl-swim-day',
    clarificationThread: []
  },
  {
    id: 't6',
    title: 'Dishwasher / kitchen cleanup',
    description: 'Load dishwasher and wipe counters.',
    doneMeans: 'Counters clear, dishwasher running, sink empty.',
    date: d(3),
    timeWindow: '19:00–19:30',
    priority: 'medium',
    category: 'cleaning',
    assignedTo: 'u-aupair-1',
    status: 'not_started',
    isRoutine: true,
    important: false,
    clarificationThread: []
  },
  {
    id: 't7',
    title: 'School event: costume prep',
    description: 'Set out costume and label water bottle.',
    doneMeans: 'Costume laid out and labeled bottle in bag.',
    date: d(4),
    timeWindow: '20:00–20:20',
    priority: 'high',
    category: 'school',
    assignedTo: 'u-aupair-1',
    status: 'needs_clarification',
    isRoutine: false,
    important: true,
    notes: 'Need to confirm if hat is needed.',
    clarificationThread: ['Do both kids need hats or only Leo?']
  },
  {
    id: 't8',
    title: 'Weekend park picnic prep',
    description: 'Pack picnic blanket and simple snacks.',
    doneMeans: 'Snacks packed, water filled, blanket by stroller.',
    date: d(5),
    timeWindow: '09:00–09:45',
    priority: 'medium',
    category: 'activities',
    assignedTo: 'u-aupair-1',
    status: 'skipped',
    isRoutine: false,
    important: false,
    notes: 'Rain forecast; may be skipped.',
    clarificationThread: []
  }
];
