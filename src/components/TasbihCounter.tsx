import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface TasbihCounterProps {
  title: string;
  defaultTarget?: number;
}

export function TasbihCounter({ title, defaultTarget = 33 }: TasbihCounterProps) {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(defaultTarget);

  const isComplete = count >= target;
  const progressPct = Math.min(100, Math.round((count / target) * 100));

  const handleTap = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="mt-5 rounded-xl border border-stone-200 bg-[#F3EFE6]/70 p-4 dark:border-stone-800 dark:bg-[#151A17]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            Penghitung Tasbih · {title}
          </p>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="font-display text-3xl font-bold text-[#14532D] dark:text-[#86EFAC]">
              {count}
            </span>
            <span className="text-sm text-stone-500 dark:text-stone-400">
              / {target} kali {isComplete ? '· Selesai' : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-stone-200/70 p-0.5 dark:bg-stone-800/90">
            {[3, 33, 100].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTarget(preset)}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                  target === preset
                    ? 'bg-white text-[#1C1917] shadow-xs dark:bg-[#1D2420] dark:text-[#F2EFE9]'
                    : 'text-stone-600 hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
                }`}
              >
                {preset}×
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCount(0)}
            aria-label="Ulangi hitungan tasbih"
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-600 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-[#0D100E] dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
        <div
          className="h-full bg-[#14532D] transition-all duration-150 dark:bg-[#4ADE80]"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <button
        type="button"
        onClick={handleTap}
        className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.99] hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer"
      >
        {isComplete ? 'Tambah Dzikir (+1)' : 'Ketuk untuk Menghitung (+1)'}
      </button>
    </div>
  );
}
