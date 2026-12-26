/**
 * Project screenshot in a browser-window frame, or (when no image is set) a generated
 * preview in the project's accent colours, so there are never broken or empty image slots.
 */

const range = (n) => Array.from({ length: n }, (_, i) => i);
const line = 'rounded-full bg-black/10 dark:bg-white/15';

function KanbanPreview({ color }) {
  return (
    <div className="grid h-full grid-cols-3 gap-2.5">
      {[3, 2, 3].map((count, col) => (
        <div key={col} className="rounded-lg bg-black/[0.04] p-2 dark:bg-white/[0.04]">
          <div
            className="mb-2.5 h-1.5 w-1/2 rounded-full opacity-80"
            style={{ background: color }}
          />
          <div className="space-y-2">
            {range(count).map((i) => (
              <div key={i} className="rounded-md bg-white p-2 shadow-sm dark:bg-white/[0.07]">
                <div className={`h-1.5 w-4/5 ${line}`} />
                <div className={`mt-1.5 h-1.5 w-1/2 ${line} opacity-60`} />
                {(i + col) % 2 === 0 && (
                  <div
                    className="mt-2 h-1.5 w-6 rounded-full opacity-70"
                    style={{ background: color }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ShopPreview({ color }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="h-2.5 w-10 rounded-full opacity-80" style={{ background: color }} />
        <div className="ml-auto h-4 w-1/3 rounded-full bg-black/[0.06] dark:bg-white/10" />
        <div className="size-4 rounded-full bg-black/10 dark:bg-white/15" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {range(6).map((i) => (
          <div
            key={i}
            className="flex flex-col rounded-md bg-white p-1.5 shadow-sm dark:bg-white/[0.07]"
          >
            <div
              className="flex-1 rounded"
              style={{ background: color, opacity: 0.18 + (i % 3) * 0.1 }}
            />
            <div className={`mt-1.5 h-1.5 w-3/4 ${line}`} />
            <div
              className="mt-1 h-1.5 w-1/3 rounded-full opacity-70"
              style={{ background: color }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartPreview({ color, color2 }) {
  const bars = [40, 65, 45, 80, 55, 90, 70, 60, 85, 50, 75, 95];
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-2.5">
        {range(3).map((i) => (
          <div key={i} className="rounded-md bg-white p-2 shadow-sm dark:bg-white/[0.07]">
            <div className={`h-1.5 w-1/2 ${line} opacity-60`} />
            <div
              className="mt-1.5 h-2.5 w-3/4 rounded-full"
              style={{ background: i === 1 ? color2 : color, opacity: 0.8 }}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white p-2.5 shadow-sm dark:bg-white/[0.07]">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${h}%`,
              background: `linear-gradient(to top, ${color}, ${color2})`,
              opacity: 0.85,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function HabitsPreview({ color, color2 }) {
  return (
    <div className="flex h-full gap-3">
      <div className="grid flex-1 grid-cols-10 content-start gap-1 rounded-md bg-white p-2.5 shadow-sm dark:bg-white/[0.07]">
        {range(50).map((i) => (
          <div
            key={i}
            className="aspect-square rounded-[3px]"
            style={{ background: color, opacity: 0.12 + (((i * 37) % 10) / 10) * 0.88 }}
          />
        ))}
      </div>
      <div className="flex w-1/3 flex-col items-center justify-center gap-2 rounded-md bg-white p-2 shadow-sm dark:bg-white/[0.07]">
        <svg viewBox="0 0 36 36" className="w-3/4 -rotate-90">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            strokeWidth="4"
            className="stroke-black/10 dark:stroke-white/15"
          />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            stroke={color2}
            strokeDasharray="70 100"
          />
        </svg>
        <div className={`h-1.5 w-2/3 ${line}`} />
      </div>
    </div>
  );
}

// City list beside a map with pins (travel tracker).
const pins = [
  [22, 30],
  [48, 22],
  [62, 46],
  [35, 62],
  [78, 34],
];
const land = [
  'left-[8%] top-[14%] h-[38%] w-[30%]',
  'left-[42%] top-[10%] h-[30%] w-[22%]',
  'left-[50%] top-[42%] h-[40%] w-[24%]',
  'left-[22%] top-[52%] h-[34%] w-[18%]',
  'left-[72%] top-[20%] h-[30%] w-[20%]',
];

function MapPreview({ color, color2 }) {
  return (
    <div className="flex h-full gap-2.5">
      <div className="flex w-[38%] flex-col gap-2 rounded-md bg-white p-2 shadow-sm dark:bg-white/[0.07]">
        <div className="h-2 w-1/2 rounded-full opacity-80" style={{ background: color }} />
        {range(4).map((i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 rounded-md border-l-2 bg-black/[0.03] p-1.5 dark:bg-white/[0.04]"
            style={{ borderColor: i % 2 ? color2 : color }}
          >
            <div className="size-2.5 shrink-0 rounded-sm bg-black/10 dark:bg-white/15" />
            <div className="flex-1 space-y-1">
              <div className={`h-1.5 w-4/5 ${line}`} />
              <div className={`h-1 w-1/2 ${line} opacity-60`} />
            </div>
          </div>
        ))}
      </div>
      <div
        className="relative flex-1 overflow-hidden rounded-md shadow-sm"
        style={{ background: `color-mix(in srgb, ${color} 14%, transparent)` }}
      >
        {land.map((cls) => (
          <div
            key={cls}
            className={`absolute rounded-[40%] ${cls}`}
            style={{ background: color, opacity: 0.22 }}
          />
        ))}
        {pins.map(([x, y], i) => (
          <div
            key={i}
            className="absolute size-2.5 -translate-1/2 rounded-full border-2 border-white shadow-md"
            style={{ left: `${x}%`, top: `${y}%`, background: i === 2 ? color2 : color }}
          />
        ))}
      </div>
    </div>
  );
}

// Friends with balances beside a split-the-bill form.
function SplitPreview({ color, color2 }) {
  const balance = ['#EF4444', '#22C55E', null];
  return (
    <div className="flex h-full gap-2.5">
      <div className="flex w-[45%] flex-col gap-1.5">
        {balance.map((tone, i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 rounded-md bg-white p-1.5 shadow-sm dark:bg-white/[0.07]"
            style={i === 1 ? { boxShadow: `inset 0 0 0 1.5px ${color}` } : undefined}
          >
            <div
              className="size-4 shrink-0 rounded-full"
              style={{ background: color2, opacity: 0.35 + i * 0.2 }}
            />
            <div className="flex-1 space-y-1">
              <div className={`h-1.5 w-1/2 ${line}`} />
              <div
                className={tone ? 'h-1 w-4/5 rounded-full' : `h-1 w-3/5 ${line} opacity-60`}
                style={tone ? { background: tone, opacity: 0.7 } : undefined}
              />
            </div>
          </div>
        ))}
        <div className="mt-auto h-3 w-1/2 rounded-md" style={{ background: color }} />
      </div>
      <div
        className="flex flex-1 flex-col gap-1.5 rounded-md p-2.5"
        style={{ background: `color-mix(in srgb, ${color} 16%, transparent)` }}
      >
        <div className="mb-0.5 h-2 w-2/3 rounded-full bg-black/20 dark:bg-white/25" />
        {range(4).map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-1.5 w-2/5 ${line}`} />
            <div className="h-3 flex-1 rounded-sm bg-white shadow-sm dark:bg-white/10" />
          </div>
        ))}
        <div className="mt-auto h-3 w-2/5 self-end rounded-md" style={{ background: color }} />
      </div>
    </div>
  );
}

const previews = {
  kanban: KanbanPreview,
  shop: ShopPreview,
  chart: ChartPreview,
  habits: HabitsPreview,
  map: MapPreview,
  split: SplitPreview,
};

export default function ProjectImage({ project }) {
  const [from, to] = project.accent;
  const Preview = previews[project.preview] ?? KanbanPreview;

  // Screenshots and generated previews share the same browser-window frame, so every card
  // looks alike and the category badge sits on the gradient instead of over the page.
  return (
    <div
      className="relative size-full overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 dot-grid-white [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-40"
      />
      <div className="absolute inset-x-[7%] top-[17%] -bottom-2 origin-bottom overflow-hidden rounded-t-xl border border-white/30 bg-white/90 shadow-2xl transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:scale-[1.03] sm:top-[14%] dark:border-white/15 dark:bg-[#0F1424]/90">
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2 dark:border-white/10"
        >
          <span className="size-2 rounded-full bg-[#FF5F57]" />
          <span className="size-2 rounded-full bg-[#FEBC2E]" />
          <span className="size-2 rounded-full bg-[#28C840]" />
          <span className="ml-3 h-2.5 w-1/3 rounded-full bg-black/[0.06] dark:bg-white/10" />
        </div>
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}, ${project.tagline.toLowerCase()}`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="h-[calc(100%-1.75rem)] w-full object-cover object-top"
          />
        ) : (
          <div aria-hidden="true" className="h-[calc(100%-1.75rem)] p-3 sm:p-4">
            <Preview color={from} color2={to} />
          </div>
        )}
      </div>
    </div>
  );
}
