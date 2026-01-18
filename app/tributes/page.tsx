"use client";

import { useState } from "react";
import { tributes, paulLedama } from "@/lib/data";

export default function TributesPage() {
  const [activeId, setActiveId] = useState<string | null>("mother");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[var(--accent)] to-[var(--background)]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] mb-4">
            Tributes
          </h1>
          <p className="text-[var(--muted)]">
            Loving words from family for {paulLedama.fullName}
          </p>
        </div>
      </section>

      {/* Tributes Content */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tributes.map((tribute) => (
              <button
                key={tribute.id}
                onClick={() =>
                  setActiveId(activeId === tribute.id ? null : tribute.id)
                }
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeId === tribute.id
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "bg-[var(--card)] text-[var(--muted)] hover:bg-[var(--accent)] border border-[var(--border)]"
                }`}
              >
                {tribute.title.replace("From ", "")}
              </button>
            ))}
          </div>

          {/* Tribute Cards */}
          <div className="space-y-6">
            {tributes.map((tribute) => (
              <div
                key={tribute.id}
                className={`overflow-hidden transition-all duration-300 ${
                  activeId === tribute.id || activeId === null
                    ? "opacity-100"
                    : "opacity-30 scale-98"
                }`}
              >
                <div
                  className="p-6 md:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] cursor-pointer hover:border-[var(--primary)]/50 transition-colors"
                  onClick={() =>
                    setActiveId(activeId === tribute.id ? null : tribute.id)
                  }
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-serif text-xl md:text-2xl text-[var(--foreground)]">
                        {tribute.title}
                      </h2>
                      <p className="text-[var(--muted)] text-sm">
                        by {tribute.author}
                      </p>
                    </div>
                    <HeartIcon
                      className={`w-6 h-6 transition-colors ${
                        activeId === tribute.id
                          ? "text-[var(--secondary)]"
                          : "text-[var(--muted)]"
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeId === tribute.id ? "max-h-[2000px]" : "max-h-24"
                    }`}
                  >
                    <div className="relative">
                      {tribute.content.split("\n\n").map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-[var(--muted)] leading-relaxed mb-4"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {/* Fade overlay when collapsed */}
                      {activeId !== tribute.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--card)] to-transparent" />
                      )}
                    </div>
                  </div>

                  {/* Read more/less */}
                  <button className="mt-2 text-[var(--primary)] text-sm font-medium flex items-center gap-1">
                    {activeId === tribute.id ? "Read less" : "Read full tribute"}
                    <ChevronIcon
                      className={`w-4 h-4 transition-transform ${
                        activeId === tribute.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Quote */}
          <div className="mt-12 text-center py-8 px-6 rounded-2xl bg-[var(--accent)]">
            <DoveIcon className="w-10 h-10 mx-auto text-[var(--secondary)] mb-4" />
            <p className="font-serif text-lg text-[var(--foreground)] mb-2">
              Forever in our hearts
            </p>
            <p className="text-[var(--muted)]">
              Rest in Eternal Peace, {paulLedama.fullName}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function DoveIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.5 2C9.5 2 8 4 8 6c0 1.5.5 2.5 1.5 3.5L6 13l2 2 4-4c.5.3 1 .5 1.5.5 2.5 0 4.5-2 4.5-4.5S14.5 2 12 2h.5zM12 4c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z" />
    </svg>
  );
}
