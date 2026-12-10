export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title mt-3 max-w-3xl">{title}</h1>
        {lead && <p className="lead mt-4 max-w-2xl">{lead}</p>}
      </div>
    </section>
  );
}
