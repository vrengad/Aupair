import { templates } from '../data/demoData';

export const TemplatesPage = () => (
  <section className="panel">
    <h2>Templates & recurring routines</h2>
    <div className="stack">
      {templates.map((template) => (
        <article key={template.id} className="task-card">
          <strong>{template.name}</strong>
          <p>{template.description}</p>
          <p className="muted">Days: {template.daysOfWeek.join(', ')}</p>
        </article>
      ))}
    </div>
  </section>
);
