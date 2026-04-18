"use client";

interface ProgressBarProps {
  percentage: number;
  showLabel?: boolean;
}

export default function ProgressBar({
  percentage,
  showLabel = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(percentage)));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#a1a1aa]">
            Progress
          </span>
          <span className="text-xs font-mono font-bold text-[#ffffff] tabular-nums">
            {clamped}%
          </span>
        </div>
      )}
      <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
