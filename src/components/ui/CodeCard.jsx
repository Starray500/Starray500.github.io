import { CircleCheck, Layers } from 'lucide-react';

// Editor colours are fixed (the card always looks like a dark code editor, in both themes).
const tone = {
  kw: 'text-[#C084FC]',
  def: 'text-[#93C5FD]',
  key: 'text-[#7DD3FC]',
  str: 'text-[#86EFAC]',
  bool: 'text-[#FDA4AF]',
  pn: 'text-[#94A3B8]',
  cm: 'text-[#64748B] italic',
};

const str = (value) => `'${value}'`;

function buildLines(profile) {
  const stack = profile.coreStack.map(str).join(', ');
  return [
    [['cm', '// about.js']],
    [
      ['kw', 'const '],
      ['def', 'engineer'],
      ['pn', ' = {'],
    ],
    [
      ['pn', '  '],
      ['key', 'name'],
      ['pn', ': '],
      ['str', str(profile.name)],
      ['pn', ','],
    ],
    [
      ['pn', '  '],
      ['key', 'role'],
      ['pn', ': '],
      ['str', str(profile.role)],
      ['pn', ','],
    ],
    [
      ['pn', '  '],
      ['key', 'location'],
      ['pn', ': '],
      ['str', str(profile.location)],
      ['pn', ','],
    ],
    [
      ['pn', '  '],
      ['key', 'stack'],
      ['pn', ': ['],
      ['str', stack],
      ['pn', '],'],
    ],
    [
      ['pn', '  '],
      ['key', 'focus'],
      ['pn', ': '],
      ['str', str('scalable, accessible apps')],
      ['pn', ','],
    ],
    [
      ['pn', '  '],
      ['key', 'available'],
      ['pn', ': '],
      ['bool', String(profile.availability.status === 'available')],
      ['pn', ','],
    ],
    [['pn', '};']],
    [],
    [
      ['kw', 'export default '],
      ['def', 'engineer'],
      ['pn', ';'],
    ],
  ];
}

/** Decorative "code editor" hero visual, used when no profile photo is set. */
export default function CodeCard({ profile }) {
  const lines = buildLines(profile);

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-lg">
      {/* Glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-accent/35 to-accent-2/35 opacity-70 blur-3xl" />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1220]/95 shadow-2xl ring-1 shadow-black/40 ring-white/5 backdrop-blur">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#FF5F57]" />
          <span className="size-3 rounded-full bg-[#FEBC2E]" />
          <span className="size-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-[#CBD5E1]">
            about.js
          </span>
          <span className="ml-auto font-mono text-[11px] text-[#64748B]">JavaScript</span>
        </div>

        {/* Code */}
        <pre className="overflow-x-auto px-4 py-5 font-mono text-[12.5px] leading-7 sm:text-[13.5px] lg:text-[11.5px] xl:text-[13.5px]">
          <code>
            {lines.map((tokens, i) => (
              <span key={i} className="flex">
                <span className="mr-4 inline-block w-4 shrink-0 text-right text-[#475569] select-none">
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {tokens.map(([t, text], j) => (
                    <span key={j} className={tone[t]}>
                      {text}
                    </span>
                  ))}
                  {i === lines.length - 1 && (
                    <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-[#818CF8]" />
                  )}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>

      {/* Floating chips */}
      <div className="absolute -top-5 -right-3 hidden animate-float items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-2 text-xs font-medium text-text shadow-xl backdrop-blur md:flex">
        <Layers className="size-4 text-accent-text" />
        Full-stack JavaScript
      </div>
      <div className="absolute -bottom-5 -left-3 hidden animate-float items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-2 text-xs font-medium text-text shadow-xl backdrop-blur [animation-delay:-3s] md:flex">
        <CircleCheck className="size-4 text-success" />
        Clean, tested, accessible
      </div>
    </div>
  );
}
