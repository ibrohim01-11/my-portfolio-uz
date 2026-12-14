export default function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-3 h-1 w-16 rounded bg-gradient-to-r from-amber to-cyan" />
      {lead && <p className="mt-4 text-muted">{lead}</p>}
    </div>
  );
}