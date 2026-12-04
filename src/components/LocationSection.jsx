import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

export default function LocationSection() {
  const { event, addressFull } = INVITATION_DATA;

  return (
    <section className="px-6 py-7 text-center">
      <p className="font-script text-3xl text-gold-200">Lokasi Acara</p>
      <p className="mt-1 text-xs text-gold-100/80">{event.locationName}</p>

      <div className="mt-4 overflow-hidden rounded-2xl border-2 border-gold-300/40 bg-crimson-950 shadow-xl">
        <iframe
          title="Peta Lokasi Gunung Bais Estate"
          src={`https://maps.google.com/maps?q=${event.googleMapsEmbedQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          className="h-52 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs leading-relaxed text-gold-100/85">
        <MapPin className="h-4 w-4 shrink-0 text-gold-300" />
        <span>{addressFull}</span>
      </p>

      <a
        href={event.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-2.5 text-xs font-bold text-crimson-900 shadow-lg transition hover:bg-gold-100"
      >
        <Navigation className="h-3.5 w-3.5" />
        Petunjuk ke Lokasi
      </a>
    </section>
  );
}
