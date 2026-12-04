import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

export default function BibleThemeSection() {
  const { reference, verseText, theme, subTheme } = INVITATION_DATA.bible;

  return (
    <section className="px-6 py-7 text-center">
      <div className="rounded-3xl border border-gold-300/35 bg-crimson-950/45 p-6 backdrop-blur-sm">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/45 bg-gold-400/15 text-gold-200">
          <BookOpen className="h-5 w-5" />
        </div>

        <p className="font-script text-3xl text-gold-200">Firman Tuhan</p>
        <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
          {reference}
        </p>

        <blockquote className="mt-4 font-serif text-base italic leading-relaxed text-white">
          &ldquo;{verseText}&rdquo;
        </blockquote>

        <div className="my-5 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gold-300/40" />
          <Sparkles className="h-4 w-4 text-gold-300" />
          <span className="h-px w-10 bg-gold-300/40" />
        </div>

        <div className="space-y-4 text-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold-300">
              Tema Natal
            </p>
            <p className="mt-1 font-serif text-base font-semibold leading-snug text-white">
              {theme}
            </p>
          </div>

          <div className="rounded-2xl border border-gold-300/20 bg-crimson-900/40 p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold-300">
              Sub Tema
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-gold-100/90">
              {subTheme}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
