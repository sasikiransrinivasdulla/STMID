"use client";

import Link from "next/link";
import ProgressBar from "./ProgressBar";

interface UnitCardProps {
  id: string;
  title: string;
  description: string;
  percentage: number;
  questionCount: number;
  completedCount: number;
}

export default function UnitCard({
  id,
  title,
  description,
  percentage,
  questionCount,
  completedCount,
}: UnitCardProps) {
  return (
    <Link href={`/unit/${id}`} id={`unit-card-${id}`} className="block h-full cursor-pointer">
      <div className="group flex flex-col h-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 ease-in-out">
        {/* Top row: Unit ID and Stats */}
        <div className="mb-4 flex items-center justify-between text-xs font-medium tracking-widest text-[#a1a1aa] uppercase">
          <span>Unit {id}</span>
          <span className="tabular-nums">
            {completedCount} / {questionCount}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-3 text-xl font-bold text-[#ffffff] tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="mb-8 text-sm text-[#a1a1aa] leading-relaxed flex-grow">
          {description}
        </p>

        {/* Progress & Action */}
        <div className="mt-auto">
          <div className="mb-6">
            <ProgressBar percentage={percentage} />
          </div>
          <div className="text-sm font-semibold text-[#ffffff] group-hover:text-gray-300 transition-colors flex items-center justify-end gap-2">
            Explore Unit <span className="transition-transform duration-300 ease-in-out group-hover:translate-x-1">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
