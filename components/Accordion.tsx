"use client";

import React, { useState, useRef, useEffect } from "react";

interface AccordionProps {
  question: string;
  answer: string;
  index: number;
  isCompleted: boolean;
  onToggleComplete: (index: number) => void;
}

export default function Accordion({
  question,
  answer,
  index,
  isCompleted,
  onToggleComplete,
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [isOpen, answer]);

  const query = `Software Testing Methodologies ${question}`;
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const diagramUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query + " diagram")}`;

  const renderAnswer = (text: string) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements: React.ReactElement[] = [];
    let inCodeBlock = false;
    let codeContent = "";
    let inTable = false;
    let tableRows: string[][] = [];

    const flushTable = () => {
      if (tableRows.length > 0) {
        elements.push(
          <div key={`table-${elements.length}`} className="my-4 overflow-x-auto rounded-lg border border-[#1a1a1a]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1a1a1a] bg-[#111111]">
                  {tableRows[0].map((cell, ci) => (
                    <th key={ci} className="px-4 py-3 text-left text-white font-medium">
                      {cell.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.slice(2).map((row, ri) => (
                  <tr key={ri} className="border-b border-[#1a1a1a] last:border-0">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 text-gray-400">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        inTable = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Code blocks
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-${i}`}
              className="my-4 rounded-lg bg-[#111] border border-[#1a1a1a] px-5 py-4 text-sm font-mono text-gray-300 overflow-x-auto"
            >
              {codeContent.trim()}
            </pre>
          );
          codeContent = "";
          inCodeBlock = false;
        } else {
          flushTable();
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        codeContent += line + "\n";
        continue;
      }

      // Table rows
      if (line.trim().startsWith("|")) {
        if (!inTable) inTable = true;
        const cells = line.split("|").filter((c) => c.trim() !== "");
        if (line.includes("---")) continue; // separator row
        tableRows.push(cells);
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Empty lines
      if (line.trim() === "") {
        elements.push(<div key={`space-${i}`} className="h-3" />);
        continue;
      }

      // Bold headers like **Title**
      if (line.trim().startsWith("**") && line.trim().endsWith("**")) {
        const text = line.trim().replace(/\*\*/g, "");
        elements.push(
          <h4 key={`h-${i}`} className="text-base font-bold text-white mt-4 mb-2 tracking-wide">
            {text}
          </h4>
        );
        continue;
      }

      // Numbered items with bold prefix like "**1. Title**"
      if (/^\*\*\d+\./.test(line.trim())) {
        const text = line.trim().replace(/\*\*/g, "");
        elements.push(
          <h4 key={`h-${i}`} className="text-base font-bold text-white mt-4 mb-2">
            {text}
          </h4>
        );
        continue;
      }

      // Bullet points
      if (line.trim().startsWith("- ")) {
        const content = line.trim().substring(2);
        elements.push(
          <div key={`li-${i}`} className="flex gap-2 ml-1 mb-1">
            <span className="text-gray-500 mt-1 flex-shrink-0 text-base">›</span>
            <span className="text-sm text-gray-400 leading-relaxed">
              {renderInlineFormatting(content)}
            </span>
          </div>
        );
        continue;
      }

      // Regular text with inline formatting
      elements.push(
        <p key={`p-${i}`} className="text-sm text-gray-400 leading-relaxed mb-2">
          {renderInlineFormatting(line.trim())}
        </p>
      );
    }

    flushTable();
    return elements;
  };

  const renderInlineFormatting = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <span key={i} className="font-bold text-white">
            {part.slice(2, -2)}
          </span>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={i} className="px-1.5 py-0.5 rounded bg-[#1a1a1a] text-white font-mono text-xs">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <div
      id={`accordion-item-${index}`}
      className="group/item bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl px-5 py-4 hover:border-white/30 transition-all duration-300 ease-in-out cursor-pointer"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex w-full items-center gap-4 text-left">
        {/* Left Checkbox */}
        <label
          className="flex-shrink-0 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(index);
          }}
        >
          <div
            className={`h-[18px] w-[18px] rounded-[4px] border flex items-center justify-center transition-colors duration-300 ease-in-out ${
              isCompleted
                ? "bg-white border-white"
                : "border-[#333333] bg-transparent hover:border-[#666666]"
            }`}
          >
            {isCompleted && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </div>
        </label>

        {/* Middle Question Text */}
        <div className="flex-1 min-w-0">
          <span className={`text-base font-medium tracking-tight transition-colors duration-300 ${isCompleted ? 'text-gray-500 line-through' : 'text-white'}`}>
            {question}
          </span>
        </div>

        {/* Right Chevron */}
        <div
          className={`flex-shrink-0 transition-transform duration-300 ease-in-out ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#a1a1aa]"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Expanded Content */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${contentHeight + 200}px` : "0px",
          opacity: isOpen ? 1 : 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div ref={contentRef} className="pt-3">
          <div className="text-gray-400 mt-3 pl-8">
            {renderAnswer(answer)}
            
            {/* Buttons inside */}
            <div className="flex gap-4 mt-6">
              <a
                href={ytUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex justify-center items-center gap-2 border border-[#1a1a1a] rounded-lg py-2 text-sm text-[#a1a1aa] hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
                id={`yt-search-${index}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                YouTube Search
              </a>

              <a
                href={diagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex justify-center items-center gap-2 border border-[#1a1a1a] rounded-lg py-2 text-sm text-[#a1a1aa] hover:bg-white hover:text-black transition-all duration-300 ease-in-out"
                id={`diagram-search-${index}`}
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
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                Diagram Search
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
