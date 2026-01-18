import { programme, paulLedama } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programme | Paul Ledama Memorial",
  description: `Burial day programme for ${paulLedama.fullName} - ${paulLedama.burialDate} at ${paulLedama.burialLocation}.`,
};

export default function ProgrammePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[var(--accent)] to-[var(--background)]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] mb-4">
            Burial Day Programme
          </h1>
          <p className="text-[var(--primary)] font-medium">
            {paulLedama.burialDate}
          </p>
          <p className="text-[var(--muted)]">{paulLedama.burialLocation}</p>
        </div>
      </section>

      {/* Programme Content */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-[var(--primary)]" />

            {/* Items */}
            <div className="space-y-6">
              {programme.map((item, index) => (
                <div key={item.id} className="relative pl-12 md:pl-16">
                  {/* Dot */}
                  <div
                    className={`absolute left-2 md:left-4 w-4 h-4 rounded-full border-2 ${
                      item.isPrelude
                        ? "bg-[var(--secondary)] border-[var(--secondary)]"
                        : "bg-[var(--card)] border-[var(--primary)]"
                    }`}
                  />

                  {/* Number */}
                  <div className="absolute left-10 md:left-14 -translate-x-1/2 text-xs font-mono text-[var(--muted)]">
                    {!item.isPrelude && item.id - 1}
                  </div>

                  {/* Content Card */}
                  <div
                    className={`p-4 md:p-6 rounded-xl border ${
                      item.isPrelude
                        ? "bg-[var(--secondary)]/10 border-[var(--secondary)]/30"
                        : "bg-[var(--card)] border-[var(--border)]"
                    }`}
                  >
                    {item.isPrelude && (
                      <span className="inline-block px-2 py-0.5 text-xs font-medium bg-[var(--secondary)] text-[var(--secondary-foreground)] rounded mb-2">
                        Before Service
                      </span>
                    )}
                    <h3 className="font-serif text-lg text-[var(--foreground)] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[var(--muted)] text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center py-8 px-6 rounded-2xl bg-[var(--accent)]">
            <CrossIcon className="w-8 h-8 mx-auto text-[var(--secondary)] mb-4" />
            <p className="text-[var(--muted)] text-sm italic">
              &ldquo;{paulLedama.scripture.verse}&rdquo;
            </p>
            <p className="text-[var(--primary)] text-sm mt-2">
              — {paulLedama.scripture.reference}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function CrossIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11 2v7H4v4h7v9h2v-9h7V9h-7V2z" />
    </svg>
  );
}
