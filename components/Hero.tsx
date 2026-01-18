import Image from "next/image";
import { paulLedama } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)] via-[var(--background)] to-[var(--background)]" />

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 opacity-10">
        <FloralDecor />
      </div>
      <div className="absolute bottom-10 right-10 w-32 h-32 opacity-10 rotate-180">
        <FloralDecor />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 text-center">
        {/* Doves */}
        <div className="flex justify-center gap-8 mb-6">
          <DoveIcon className="w-8 h-8 text-[var(--secondary)] animate-pulse" />
          <DoveIcon className="w-8 h-8 text-[var(--secondary)] animate-pulse delay-75 scale-x-[-1]" />
        </div>

        {/* Photo Frame */}
        <div className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--secondary)] to-[var(--primary)] p-1">
            <div className="w-full h-full rounded-full overflow-hidden bg-[var(--card)]">
              <Image
                src={paulLedama.heroImage}
                alt={paulLedama.fullName}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 288px"
              />
            </div>
          </div>
          {/* Decorative ring */}
          <div className="absolute -inset-2 rounded-full border-2 border-[var(--secondary)]/30" />
          <div className="absolute -inset-4 rounded-full border border-[var(--secondary)]/20" />
        </div>

        {/* Title */}
        <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-2">
          In Loving Memory of
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
          {paulLedama.fullName}
        </h1>

        {/* Dates */}
        <div className="flex items-center justify-center gap-4 text-lg sm:text-xl text-[var(--muted)] mb-8">
          <span className="font-serif">{paulLedama.birthDate}</span>
          <span className="text-[var(--secondary)]">—</span>
          <span className="font-serif">{paulLedama.deathDate}</span>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-16 h-px bg-[var(--secondary)]" />
          <DiamondIcon className="w-3 h-3 text-[var(--secondary)]" />
          <div className="w-16 h-px bg-[var(--secondary)]" />
        </div>

        {/* Scripture */}
        <blockquote className="max-w-2xl mx-auto">
          <p className="font-serif italic text-lg sm:text-xl text-[var(--foreground)] leading-relaxed mb-4">
            &ldquo;{paulLedama.scripture.verse}&rdquo;
          </p>
          <cite className="text-[var(--primary)] font-medium not-italic">
            — {paulLedama.scripture.reference}
          </cite>
        </blockquote>

        {/* Burial Info */}
        <div className="mt-12 p-6 rounded-2xl bg-[var(--card)]/50 backdrop-blur-sm border border-[var(--border)]">
          <p className="text-[var(--muted)] text-sm uppercase tracking-wide mb-1">
            Burial Service
          </p>
          <p className="font-serif text-lg text-[var(--foreground)]">
            {paulLedama.burialDate}
          </p>
          <p className="text-[var(--muted)]">{paulLedama.burialLocation}</p>
        </div>
      </div>
    </section>
  );
}

function DoveIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.5 2C9.5 2 8 4 8 6c0 1.5.5 2.5 1.5 3.5L6 13l2 2 4-4c.5.3 1 .5 1.5.5 2.5 0 4.5-2 4.5-4.5S14.5 2 12 2h.5zM12 4c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3zm-9 8l-1 1 4 4 2-2-4-4 1-1-2 2zm18 0l1 1-4 4-2-2 4-4-1-1 2 2z" />
    </svg>
  );
}

function DiamondIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 12l10 10 10-10L12 2z" />
    </svg>
  );
}

function FloralDecor() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className="text-[var(--primary)]">
      <path d="M50 10c-5 10-15 15-25 15 10 5 15 15 15 25-5-10-15-15-25-15 10-5 15-15 15-25 5 10 15 15 25 15-10-5-15-15-15-25 5 10 15 15 25 15-10 5-15 15-15 25 5-10 15-15 25-15-10 5-15 15-15 25-5-10-15-15-25-15 10-5 15-15 15-25z" />
    </svg>
  );
}
