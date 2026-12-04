import React, { useState } from 'react';

function LogoBadge({ src, alt, fallbackTitle, fallbackSub }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-gold-300/70 bg-white/95 p-2 shadow-lg">
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-gold-300/70 bg-crimson-950/90 px-1.5 text-center shadow-lg">
      <span className="font-serif text-[11px] font-bold tracking-wider text-gold-300">
        {fallbackTitle}
      </span>
      <span className="mt-0.5 text-[8px] leading-tight text-gold-100/80">
        {fallbackSub}
      </span>
    </div>
  );
}

export default function LogoPair() {
  return (
    <div className="flex items-center justify-center gap-4">
      <LogoBadge
        src="/assets/logo-lonsum.png"
        alt="Logo PT. PP. London Sumatra Indonesia Tbk."
        fallbackTitle="LONSUM"
        fallbackSub="Indonesia"
      />
      <LogoBadge
        src="/assets/logo-pkuk.png"
        alt="Logo PKUK Gunung Bais Location"
        fallbackTitle="PKUK"
        fallbackSub="Gunung Bais"
      />
    </div>
  );
}
