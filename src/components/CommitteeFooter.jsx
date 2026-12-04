import React from 'react';
import { PineCornerSprig } from './ChristmasDecor';
import { INVITATION_DATA } from '../data/invitationData';

export default function CommitteeFooter() {
  const { closingBody, organization, units, committee, letterDate, company } =
    INVITATION_DATA;

  return (
    <footer className="relative overflow-hidden px-6 pb-10 pt-4 text-center">
      <PineCornerSprig position="bottom-left" />
      <PineCornerSprig position="bottom-right" />

      <div className="relative z-10">
        <p className="font-serif text-sm italic leading-relaxed text-gold-100/90">
          {closingBody}
        </p>

        <p className="mt-6 font-script text-4xl text-gold-200">
          Tuhan Yesus Memberkati
        </p>

        <div className="my-6 h-px bg-gradient-to-r from-transparent via-gold-300/45 to-transparent" />

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
          Hormat Kami, Panitia Perayaan Natal
        </p>
        <p className="mt-1 text-xs font-medium text-white">{organization}</p>
        <p className="text-xs text-gold-200/85">{units}</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-gold-300/25 bg-crimson-950/50 p-3">
            <p className="text-[11px] text-gold-300/85">Ketua Panitia</p>
            <p className="mt-1 font-serif text-sm font-semibold text-white">
              {committee.chairperson}
            </p>
          </div>
          <div className="rounded-2xl border border-gold-300/25 bg-crimson-950/50 p-3">
            <p className="text-[11px] text-gold-300/85">Sekretaris</p>
            <p className="mt-1 font-serif text-sm font-semibold text-white">
              {committee.secretary}
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-gold-300/25 bg-crimson-950/50 p-3">
          <p className="text-[11px] text-gold-300/85">Mengetahui, Ketua PKUK</p>
          <p className="mt-1 font-serif text-sm font-semibold text-white">
            {committee.pkukChair}
          </p>
        </div>

        <p className="mt-6 text-[11px] text-gold-100/60">
          {letterDate} • {company}
        </p>
      </div>
    </footer>
  );
}
