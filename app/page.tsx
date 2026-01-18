import React from "react";
import Hero from "@/components/Hero";
import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Quick Navigation */}
      <section className="py-12 px-4 bg-[var(--accent)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-2xl text-center text-[var(--foreground)] mb-8">
            Explore the Celebration of Life
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group p-6 rounded-xl bg-[var(--card)] border border-[var(--border)] text-center hover:border-[var(--primary)] hover:shadow-lg transition-all hover:no-underline"
              >
                <NavIcon name={link.label} />
                <span className="block mt-3 text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--primary)]">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Intro */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <DoveIcon className="w-12 h-12 mx-auto text-[var(--secondary)] mb-6" />
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--foreground)] mb-6">
            A Life Beautifully Lived
          </h2>
          <p className="text-[var(--muted)] leading-relaxed mb-8">
            Paul Ledama Sekento was a beloved son, father, brother, and friend. His kind heart,
            entrepreneurial spirit, and dedication to family touched everyone who knew him. Though
            his journey with us was cut short, the love and memories he left behind will forever
            remain in our hearts.
          </p>
          <Link
            href="/biography"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg font-medium hover:opacity-90 transition-opacity hover:no-underline"
          >
            Read Full Biography
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

function NavIcon({ name }: { name: string }) {
  const icons: { [key: string]: React.ReactNode } = {
    Biography: (
      <svg className="w-8 h-8 mx-auto text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    Tributes: (
      <svg className="w-8 h-8 mx-auto text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    Gallery: (
      <svg className="w-8 h-8 mx-auto text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    Programme: (
      <svg className="w-8 h-8 mx-auto text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    Hymns: (
      <svg className="w-8 h-8 mx-auto text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
  };

  return icons[name] || <div className="w-8 h-8" />;
}

function DoveIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.5 2C9.5 2 8 4 8 6c0 1.5.5 2.5 1.5 3.5L6 13l2 2 4-4c.5.3 1 .5 1.5.5 2.5 0 4.5-2 4.5-4.5S14.5 2 12 2h.5zM12 4c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
