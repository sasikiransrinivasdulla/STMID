"use client";

import { useEffect, useState } from "react";
import { units } from "@/lib/data";
import UnitCard from "@/components/UnitCard";

export default function Dashboard() {
  const [completionData, setCompletionData] = useState<Record<string, number[]>>(
    {}
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const data: Record<string, number[]> = {};
    units.forEach((unit) => {
      try {
        const stored = localStorage.getItem(`stm-completed-${unit.id}`);
        data[unit.id] = stored ? JSON.parse(stored) : [];
      } catch {
        data[unit.id] = [];
      }
    });
    setCompletionData(data);
    setMounted(true);

    const handleStorage = () => {
      const updated: Record<string, number[]> = {};
      units.forEach((unit) => {
        try {
          const stored = localStorage.getItem(`stm-completed-${unit.id}`);
          updated[unit.id] = stored ? JSON.parse(stored) : [];
        } catch {
          updated[unit.id] = [];
        }
      });
      setCompletionData(updated);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const totalQuestions = units.reduce(
    (sum, u) => sum + u.questions.length,
    0
  );
  const totalCompleted = units.reduce(
    (sum, u) => sum + (completionData[u.id]?.length || 0),
    0
  );
  const overallPct =
    totalQuestions > 0
      ? Math.round((totalCompleted / totalQuestions) * 100)
      : 0;

  return (
    <div
      className={`min-h-screen bg-[#000000] transition-opacity duration-700 ease-in-out ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        
        {/* Top Nav with Full Syllabus button */}
        <nav className="flex justify-end">
          <a
            href="/syllabus/stm.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#1a1a1a] rounded-full px-4 py-2 hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
          >
            <div className="h-2 w-2 rounded-sm bg-blue-500" />
            <span className="text-sm font-medium">Full Syllabus</span>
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
              className="ml-1 opacity-50"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </nav>

        {/* Hero Section */}
        <div className="text-center space-y-4">
          <p className="text-xs font-bold tracking-[0.3em] text-[#a1a1aa] uppercase">
            Academic Research Platform
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-[#ffffff] tracking-tight">
            Software Testing Methodologies
          </h1>
          <p className="text-sm md:text-base text-[#a1a1aa] font-medium">
            A minimalist modern web.
          </p>
        </div>

        {/* Overall Completion Box */}
        <div className="mx-auto max-w-xl bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6">
          <div className="flex justify-between items-center mb-3 text-xs font-bold tracking-widest text-[#a1a1aa] uppercase">
            <span>Syllabus Completion</span>
            <span className="text-[#ffffff] text-sm tabular-nums">{overallPct}%</span>
          </div>
          
          <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden mb-3">
            <div
              className="h-full bg-white rounded-full transition-all duration-700 ease-in-out"
              style={{ width: `${overallPct}%` }}
            />
          </div>

          <div className="text-center text-xs font-medium tracking-[0.1em] text-[#a1a1aa] uppercase tabular-nums">
            {totalCompleted} OF {totalQuestions} TOPICS MASTERED
          </div>
        </div>

        {/* Unit Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {units.map((unit) => {
            const completed = completionData[unit.id]?.length || 0;
            const percentage =
              unit.questions.length > 0
                ? (completed / unit.questions.length) * 100
                : 0;
            return (
              <UnitCard
                key={unit.id}
                id={unit.id}
                title={unit.title}
                description={unit.description}
                percentage={percentage}
                questionCount={unit.questions.length}
                completedCount={completed}
              />
            );
          })}
        </div>

      </div>
    </div>
  );
}
