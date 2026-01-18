import Link from "next/link";
import { paulLedama, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)] mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Memorial Info */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-lg font-semibold mb-2 text-[var(--foreground)]">
              In Loving Memory
            </h3>
            <p className="text-[var(--muted)] text-sm">
              {paulLedama.fullName}
            </p>
            <p className="text-[var(--muted)] text-sm">
              {paulLedama.birthDate} - {paulLedama.deathDate}
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Kerarapon+Village+Oloolua+Location+Kenya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] text-sm mt-2 inline-block hover:text-[var(--primary)] transition-colors"
            >
              📍 {paulLedama.hometown}
            </a>
          </div>

          {/* Navigation */}
          <div className="text-center">
            <h3 className="font-serif text-lg font-semibold mb-2 text-[var(--foreground)]">
              Navigation
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Scripture */}
          <div className="text-center md:text-right">
            <h3 className="font-serif text-lg font-semibold mb-2 text-[var(--foreground)]">
              Scripture
            </h3>
            <p className="text-[var(--muted)] text-sm italic">
              &ldquo;{paulLedama.scripture.verse.substring(0, 80)}...&rdquo;
            </p>
            <p className="text-[var(--secondary)] text-sm mt-1">
              — {paulLedama.scripture.reference}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--border)] mt-8 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[var(--muted)] text-xs text-center md:text-left">
              Celebrating the life of {paulLedama.fullName}. Forever in our
              hearts.
            </p>
            <div className="flex items-center gap-2">
              <DoveIcon className="w-4 h-4 text-[var(--secondary)]" />
              <span className="text-[var(--muted)] text-xs">
                Rest in Eternal Peace
              </span>
              <DoveIcon className="w-4 h-4 text-[var(--secondary)]" />
            </div>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="mt-6 pt-4 border-t border-[var(--border)]/50 text-center">
          <p className="text-[var(--muted-foreground)] text-[10px] opacity-60 hover:opacity-100 transition-opacity">
            Crafted with ❤️ by{" "}
            <a
              href="https://developer.ericgitangu.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--primary)] transition-colors"
            >
              Eric Gitangu
            </a>
          </p>
        </div>
      </div>
    </footer>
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
      <path d="M12 3c-1.5 0-3 .5-4 1.5C7 5.5 6 7 6 9c0 1 .5 2 1 3l-3 3 1.5 1.5L9 13c1 .5 2 1 3 1s2-.5 3-1l3.5 3.5L20 15l-3-3c.5-1 1-2 1-3 0-2-1-3.5-2-4.5-1-1-2.5-1.5-4-1.5zm0 2c1 0 2 .3 2.8 1 .8.8 1.2 1.8 1.2 3 0 .7-.2 1.3-.5 2l-.5 1 2 2-1 1-2-2-1 .5c-.7.3-1.3.5-2 .5s-1.3-.2-2-.5l-1-.5-2 2-1-1 2-2-.5-1c-.3-.7-.5-1.3-.5-2 0-1.2.4-2.2 1.2-3 .8-.7 1.8-1 2.8-1z" />
    </svg>
  );
}
