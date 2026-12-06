type ArchitectureProps = {
  agent: string;
  systems: readonly string[];
  notes: readonly string[];
};

export function ArchitectureDiagram({ agent, systems, notes }: ArchitectureProps) {
  return (
    <figure className="rounded-[1.75rem] border border-line bg-surface/70 p-5 sm:p-8">
      <figcaption className="font-mono text-xs text-muted">orchestration</figcaption>
      <div className="mt-6 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        <div className="grid h-24 w-full place-items-center rounded-2xl border border-accent bg-accent/10 font-display text-xl text-accent lg:h-36 lg:w-40 lg:shrink-0">
          {agent}
        </div>
        <div className="hidden h-px flex-1 bg-accent/60 lg:block" aria-hidden />
        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          {systems.map((system) => (
            <div
              key={system}
              className="rounded-2xl border border-teal/50 bg-bg px-3 py-4 text-center text-sm leading-snug"
            >
              {system}
            </div>
          ))}
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </figure>
  );
}
