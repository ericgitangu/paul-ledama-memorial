"use client";

import { useState } from "react";
import { hymns, paulLedama } from "@/lib/data";

export default function HymnsPage() {
  const [openHymn, setOpenHymn] = useState<string | null>("nitaingia-lango-lake");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[var(--accent)] to-[var(--background)]">
        <div className="max-w-4xl mx-auto text-center">
          <MusicIcon className="w-12 h-12 mx-auto text-[var(--secondary)] mb-4" />
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] mb-4">
            Funeral Hymns
          </h1>
          <p className="text-[var(--muted)]">
            Songs of hope and comfort for {paulLedama.fullName}&apos;s memorial service
          </p>
        </div>
      </section>

      {/* Hymns Accordion */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {hymns.map((hymn) => (
            <div
              key={hymn.id}
              className="rounded-2xl border border-[var(--border)] overflow-hidden bg-[var(--card)]"
            >
              {/* Header */}
              <button
                onClick={() => setOpenHymn(openHymn === hymn.id ? null : hymn.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[var(--accent)]/50 transition-colors"
              >
                <div>
                  <h2 className="font-serif text-lg md:text-xl text-[var(--foreground)]">
                    {hymn.title}
                  </h2>
                  <span className="text-xs text-[var(--muted)] uppercase tracking-wider">
                    {hymn.language}
                  </span>
                </div>
                <ChevronIcon
                  className={`w-5 h-5 text-[var(--muted)] transition-transform duration-300 ${
                    openHymn === hymn.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Content */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openHymn === hymn.id ? "max-h-[2000px]" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-6 border-t border-[var(--border)]">
                  <div className="pt-6 space-y-6">
                    {hymn.verses.map((verse, index) => (
                      <div key={index}>
                        <h3 className="text-sm font-semibold text-[var(--primary)] mb-2">
                          {verse.title}
                        </h3>
                        <pre className="font-sans text-[var(--muted)] whitespace-pre-wrap leading-relaxed">
                          {verse.lyrics}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="max-w-3xl mx-auto mt-12 text-center py-8 px-6 rounded-2xl bg-[var(--accent)]">
          <NoteIcon className="w-8 h-8 mx-auto text-[var(--secondary)] mb-4" />
          <p className="text-[var(--muted)] text-sm">
            These hymns bring comfort and hope as we celebrate the life of{" "}
            {paulLedama.fullName} and trust in God&apos;s promise of eternal life.
          </p>
        </div>
      </section>
    </div>
  );
}

function MusicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
      />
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

function NoteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  );
}
