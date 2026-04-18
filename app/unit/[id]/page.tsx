"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { units } from "@/lib/data";
import Accordion from "@/components/Accordion";

export default function UnitPage() {
  const params = useParams();
  const unitId = params.id as string;
  const unit = units.find((u) => u.id === unitId);

  const [completed, setCompleted] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`stm-completed-${unitId}`);
      if (stored) {
        setCompleted(JSON.parse(stored));
      }
    } catch {
      setCompleted([]);
    }
    setMounted(true);
  }, [unitId]);

  const handleToggleComplete = (index: number) => {
    setCompleted((prev) => {
      const updated = prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index];
      localStorage.setItem(`stm-completed-${unitId}`, JSON.stringify(updated));
      return updated;
    });
  };

  if (!unit) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 opacity-30 text-[#ffffff]">404</div>
          <h1 className="text-3xl font-bold text-[#ffffff] mb-4">
            Unit not found
          </h1>
          <Link href="/" className="text-lg text-[#a1a1aa] hover:text-white transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#000000] transition-opacity duration-700 ease-in-out ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        
        {/* Top Nav Back Link */}
        <nav className="flex justify-start">
          <Link href="/" className="text-sm font-medium text-[#a1a1aa] hover:text-white transition-colors duration-300 ease-in-out">
            ← Back to Dashboard
          </Link>
        </nav>

        {/* Header */}
        <header className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1a1a1a] pb-6">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-[0.2em] text-[#a1a1aa] uppercase">
                DEEP DIVE
              </p>
              <h1 className="text-5xl font-bold text-[#ffffff] tracking-tight">
                Unit {unit.id}: {unit.title}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={unit.notesPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1a1a1a] rounded-full px-4 py-2 hover:bg-white hover:text-black transition-all duration-300 ease-in-out group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#a1a1aa] group-hover:text-black transition-colors"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span className="text-sm font-medium">Notes</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#a1a1aa] group-hover:text-black transition-colors ml-1"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              <span className="text-sm font-medium text-[#a1a1aa]">
                {unit.questions.length} Topics
              </span>
            </div>
          </div>
        </header>

        {/* Topics Separator */}
        <div className="text-center pt-2">
          <span className="text-xs font-bold tracking-[0.3em] text-[#a1a1aa] uppercase">
            TOPICS
          </span>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {unit.questions.map((q, index) => (
            <Accordion
              key={index}
              question={q.question}
              answer={q.answer}
              index={index}
              isCompleted={completed.includes(index)}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
