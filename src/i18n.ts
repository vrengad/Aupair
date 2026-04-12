const en = {
  appName: 'Aupair Daily',
  todayOnly: 'Today only',
  routineTasks: 'Routine',
  extraTasks: 'Extra requests',
  doneMeans: 'Done means',
  needHelp: 'Need help',
  addNote: 'Add note',
  complete: 'Done'
};

export type TranslationKey = keyof typeof en;

export const t = (key: TranslationKey, locale: 'en' | 'nl' = 'en') => {
  if (locale === 'nl') {
    return en[key];
  }

  return en[key];
};
