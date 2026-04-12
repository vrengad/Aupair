export const KpiCard = ({ label, value }: { label: string; value: string | number }) => (
  <article className="kpi-card">
    <span>{label}</span>
    <strong>{value}</strong>
  </article>
);
