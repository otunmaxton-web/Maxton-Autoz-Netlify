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
    <section className="bg-ink text-white">
      <div className="container-page py-12 md:py-16">
        <p className="eyebrow-light">{eyebrow}</p>
        <h1 className="page-title mt-4 max-w-3xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{lead}</p>}
      </div>
    </section>
  );
}
