type Node = { id: string; title: string; text: string };

const POSITIONS = [
  { x: 500, y: 90 },
  { x: 160, y: 250 },
  { x: 840, y: 250 },
  { x: 290, y: 470 },
  { x: 710, y: 470 },
];

const LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 4],
  [0, 3],
  [0, 4],
  [1, 2],
];

export function FrameworkDiagram({ nodes }: { nodes: readonly Node[] }) {
  return (
    <div className="mt-14">
      <figure
        className="framework relative mx-auto hidden aspect-[1000/580] max-w-5xl md:block"
        aria-labelledby="framework-caption"
      >
        <svg aria-hidden viewBox="0 0 1000 580" className="absolute inset-0 size-full" fill="none">
          <circle cx="500" cy="300" r="250" stroke="currentColor" strokeOpacity="0.1" />
          <circle
            cx="500"
            cy="300"
            r="150"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeDasharray="2 6"
          />
          {LINKS.map(([a, b]) => {
            const p = POSITIONS[a]!;
            const q = POSITIONS[b]!;
            const mx = (p.x + q.x) / 2 + (q.y - p.y) * 0.12;
            const my = (p.y + q.y) / 2 - (q.x - p.x) * 0.12;
            return (
              <path
                key={`${a}-${b}`}
                data-framework-link
                d={`M${p.x} ${p.y} Q ${mx} ${my} ${q.x} ${q.y}`}
                stroke="var(--teal)"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            );
          })}
          <text
            x="500"
            y="306"
            textAnchor="middle"
            className="fill-current font-mono text-[13px] tracking-[0.2em] opacity-60"
          >
            EVERY CHILD
          </text>
        </svg>
        {nodes.map((node, index) => {
          const pos = POSITIONS[index]!;
          return (
            <div
              key={node.id}
              className="absolute w-[17rem] -translate-x-1/2 -translate-y-1/2 text-center"
              style={{ left: `${pos.x / 10}%`, top: `${(pos.y / 580) * 100}%` }}
            >
              <span
                aria-hidden
                className="mx-auto mb-3 block size-3.5 rounded-full bg-teal ring-8 ring-[color-mix(in_oklab,var(--teal)_18%,transparent)]"
              />
              <p className="display text-[1.75rem] leading-none">{node.title}</p>
              <p className="mt-2 text-sm text-muted">{node.text}</p>
            </div>
          );
        })}
        <figcaption id="framework-caption" className="sr-only">
          Five connected parts of the AUREVYN Framework, arranged around every child.
        </figcaption>
      </figure>
      <ol className="relative space-y-8 md:hidden">
        <span aria-hidden className="absolute top-2 bottom-2 left-[6px] w-px bg-teal/50" />
        {nodes.map((node) => (
          <li key={node.id} className="relative pl-9">
            <span aria-hidden className="absolute top-2 left-0 size-3.5 rounded-full bg-teal" />
            <p className="display text-[1.75rem] leading-none">{node.title}</p>
            <p className="mt-2 text-muted">{node.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
