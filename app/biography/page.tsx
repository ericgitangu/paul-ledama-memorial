import Image from "next/image";
import { paulLedama, biography, family } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biography | Paul Ledama Memorial",
  description: `The life story of ${paulLedama.fullName} - his childhood, education, career, and the loving family he leaves behind.`,
};

export default function BiographyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[var(--accent)] to-[var(--background)]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] mb-4">
            Biography
          </h1>
          <p className="text-[var(--muted)]">
            The Life Story of {paulLedama.fullName}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Intro with Image */}
          <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={paulLedama.heroImage}
                  alt={paulLedama.fullName}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="font-serif text-2xl text-[var(--foreground)] mb-4">
                Early Life & Childhood
              </h2>
              <div className="prose prose-slate dark:prose-invert">
                {biography.childhood.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="text-[var(--muted)] leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <Divider />

          {/* Education */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-4 flex items-center gap-3">
              <EducationIcon className="w-6 h-6 text-[var(--primary)]" />
              Education
            </h2>
            {biography.education.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-[var(--muted)] leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Divider */}
          <Divider />

          {/* Career */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-4 flex items-center gap-3">
              <CareerIcon className="w-6 h-6 text-[var(--primary)]" />
              Career & Work Life
            </h2>
            {biography.career.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-[var(--muted)] leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Divider */}
          <Divider />

          {/* Family */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-6 flex items-center gap-3">
              <FamilyIcon className="w-6 h-6 text-[var(--primary)]" />
              Family
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Parents */}
              <div className="p-6 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                <h3 className="font-serif text-lg text-[var(--foreground)] mb-3">
                  Parents
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  Father: {family.parents.father}
                </p>
                <p className="text-[var(--muted)] text-sm">
                  Mother: {family.parents.mother}
                </p>
              </div>

              {/* Grandparents */}
              <div className="p-6 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                <h3 className="font-serif text-lg text-[var(--foreground)] mb-3">
                  Grandparents
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  {family.grandparents.grandfather}
                </p>
                <p className="text-[var(--muted)] text-sm">
                  {family.grandparents.grandmother}
                </p>
              </div>

              {/* Children */}
              <div className="p-6 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                <h3 className="font-serif text-lg text-[var(--foreground)] mb-3">
                  Children
                </h3>
                {family.children.map((child) => (
                  <p key={child.name} className="text-[var(--muted)] text-sm">
                    {child.name} {child.nickname && `(${child.nickname})`} -{" "}
                    {child.relation}
                  </p>
                ))}
              </div>

              {/* Siblings */}
              <div className="p-6 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                <h3 className="font-serif text-lg text-[var(--foreground)] mb-3">
                  Siblings
                </h3>
                {family.siblings.map((sibling) => (
                  <p key={sibling.name} className="text-[var(--muted)] text-sm">
                    {sibling.name}{" "}
                    {sibling.nickname && `(${sibling.nickname})`} -{" "}
                    {sibling.relation}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <Divider />

          {/* Final Days */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl text-[var(--foreground)] mb-4 flex items-center gap-3">
              <HeartIcon className="w-6 h-6 text-[var(--secondary)]" />
              Final Days
            </h2>
            {biography.sickness.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-[var(--muted)] leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Closing */}
          <div className="text-center py-8 px-6 rounded-2xl bg-[var(--accent)]">
            <p className="font-serif italic text-lg text-[var(--foreground)]">
              &ldquo;{paulLedama.scripture.verse}&rdquo;
            </p>
            <p className="text-[var(--primary)] mt-2">
              — {paulLedama.scripture.reference}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-2 my-8">
      <div className="w-16 h-px bg-[var(--border)]" />
      <div className="w-2 h-2 rounded-full bg-[var(--secondary)]" />
      <div className="w-16 h-px bg-[var(--border)]" />
    </div>
  );
}

function EducationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 14l9-5-9-5-9 5 9 5z" />
      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
    </svg>
  );
}

function CareerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function FamilyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}
