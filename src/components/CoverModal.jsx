import React from 'react';
import { MailOpen } from 'lucide-react';
import { HangingOrnaments, PineCornerSprig } from './ChristmasDecor';
import LogoPair from './LogoPair';
import { INVITATION_DATA } from '../data/invitationData';

export default function CoverModal({ guestName, isOpen, onOpen }) {
  if (isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-crimson-950/95 px-4 py-6 backdrop-blur-md transition-opacity duration-700">
      <div className="relative flex h-full max-h-[760px] w-full max-w-md flex-col items-center justify-between overflow-hidden rounded-[2rem] border border-gold-300/35 bg-gradient-to-b from-crimson-800 via-crimson-900 to-crimson-950 px-6 pb-12 pt-0 text-center shadow-2xl">
        {/* Top Hanging Gold Bauble & Snowflakes */}
        <HangingOrnaments />

        {/* Corner Pine & Holly */}
        <PineCornerSprig position="bottom-left" />
        <PineCornerSprig position="bottom-right" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
          <div className="mb-3 scale-95">
            <LogoPair />
          </div>

          <p className="font-serif text-sm tracking-wide text-gold-100/90">
            Undangan Perayaan
          </p>

          <h1 className="mt-1 px-2 py-1 font-script text-5xl leading-[1.15] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:text-6xl">
            Merry
            <span className="block">Christmas</span>
          </h1>

          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-300">
            {INVITATION_DATA.organization}
          </p>

          <div className="mt-7 space-y-1">
            <p className="font-serif text-xs text-gold-100/85">
              Kepada Yth.
            </p>
            <p className="pt-1 font-serif text-xl font-bold text-gold-200">
              {guestName || 'Bapak/Ibu, Saudara/i'}
            </p>
            <p className="font-serif text-xs text-gold-100/80">Di Tempat</p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold text-crimson-900 shadow-xl shadow-black/30 transition hover:bg-gold-100 active:scale-[0.97]"
          >
            <MailOpen className="h-4 w-4" />
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
