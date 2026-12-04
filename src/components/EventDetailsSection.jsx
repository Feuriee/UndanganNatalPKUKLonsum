import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Mic2, CalendarPlus } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function EventDetailsSection() {
  const { event, organization, units } = INVITATION_DATA;
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(event.isoDateTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(event.isoDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [event.isoDateTime]);

  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `Perayaan Natal 2026 - ${organization} (${units})`
  )}&dates=20261212T070000Z/20261212T110000Z&location=${encodeURIComponent(
    event.locationName
  )}&details=${encodeURIComponent(
    `Tema: ${INVITATION_DATA.bible.theme} (${INVITATION_DATA.bible.reference})\nPembicara: ${event.speaker}`
  )}`;

  const countdownItems = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section className="px-6 py-4 text-center">
      <p className="font-script text-3xl text-gold-200">Diselenggarakan pada:</p>

      <div className="mt-4 space-y-3.5">
        <div className="flex flex-col items-center">
          <Calendar className="mb-1 h-6 w-6 text-gold-200" />
          <p className="font-serif text-base font-semibold text-white">
            {event.dayDate}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-gold-100/85">
            <Clock className="h-3.5 w-3.5 text-gold-300" />
            {event.time}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <MapPin className="mb-1 h-6 w-6 text-gold-200" />
          <p className="font-serif text-base font-semibold text-white">
            {event.locationName}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Mic2 className="mb-1 h-5 w-5 text-gold-200" />
          <p className="text-[11px] uppercase tracking-wider text-gold-300">
            Pembicara
          </p>
          <p className="font-serif text-base font-semibold text-white">
            {event.speaker}
          </p>
        </div>
      </div>

      {/* 4 White-Bordered Countdown Boxes */}
      <div className="mt-5 grid grid-cols-4 gap-2.5">
        {countdownItems.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/75 bg-crimson-950/30 py-2.5 text-center backdrop-blur-sm"
          >
            <span className="block font-serif text-2xl font-bold text-white">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-gold-100/85">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <a
        href={calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-2.5 text-xs font-bold text-crimson-900 shadow-lg transition hover:bg-gold-100"
      >
        <CalendarPlus className="h-4 w-4" />
        Add to Calendar
      </a>
    </section>
  );
}
