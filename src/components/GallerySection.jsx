import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'Perayaan Natal', label: 'Natal' },
  { id: 'Ibadah Raya', label: 'Ibadah' },
  { id: 'Kunjungan Kasih', label: 'Kunjungan' },
  { id: 'Sekolah Minggu', label: 'Sekolah Minggu' },
];

export default function GallerySection() {
  const photos = INVITATION_DATA.gallery;
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return photos;
    return photos.filter((p) =>
      p.caption.toLowerCase().includes(activeCategory.toLowerCase())
    );
  }, [activeCategory, photos]);

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev > 0 ? prev - 1 : filteredPhotos.length - 1
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev < filteredPhotos.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <section className="px-5 py-2 text-center">
      <p className="font-script text-3xl text-gold-200">Galeri Foto</p>
      <p className="mt-0.5 text-xs text-gold-100/80">
        Momen Kebersamaan PKUK Gunung Bais ({filteredPhotos.length} foto)
      </p>

      {/* Category Filter Pills */}
      <div
        data-no-tap-next="true"
        className="mt-3 flex flex-wrap justify-center gap-1.5"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setActiveCategory(cat.id);
              setSelectedIndex(null);
            }}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              activeCategory === cat.id
                ? 'bg-white text-crimson-900 shadow'
                : 'border border-gold-300/30 bg-crimson-950/50 text-gold-100/85 hover:border-gold-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Scrollable Grid with comfortable spacing above bottom nav */}
      <div
        data-no-tap-next="true"
        className="mt-3.5 grid max-h-[44vh] grid-cols-2 gap-2.5 overflow-y-auto rounded-2xl border border-gold-300/20 bg-crimson-950/30 p-2.5"
      >
        {filteredPhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group relative overflow-hidden rounded-xl border border-gold-300/30 bg-crimson-950 text-left shadow-md transition hover:border-gold-200"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-2">
              <p className="line-clamp-1 text-[10px] font-medium text-gold-100">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-gold-100/70">
        <ImageIcon className="h-3.5 w-3.5" />
        Gulir &amp; ketuk foto untuk memperbesar
      </p>

      {/* Portal Lightbox so it sits cleanly above all fixed nav & ornaments */}
      {selectedPhoto &&
        createPortal(
          <div
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold-300/45 bg-crimson-950 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup foto"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-black/50">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="max-h-[68vh] w-full object-contain"
                />
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="p-4 text-center">
                <p className="text-sm font-medium text-gold-100">
                  {selectedPhoto.caption}
                </p>
                <p className="mt-1 text-[11px] text-gold-300/80">
                  {selectedIndex + 1} / {filteredPhotos.length}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
