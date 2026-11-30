'use client';

// Photo slot for POLYZ members and the group photo. Until the standard
// face files are added (POLYZ_PHOTOS_READY in polyzData.ts), it renders a
// clean placeholder: the initial letter on the member's signature-color
// gradient. If a photo file fails to load, it falls back to the same
// placeholder.
import { useState } from 'react';
import { POLYZ_PHOTOS_READY } from './polyzData';

export function PolyzPhoto({
  src,
  alt,
  label,
  color,
  colors,
  className = '',
  imgClassName = '',
}: {
  src: string;
  alt: string;
  label: string; // shown in the placeholder (initial or "POLYZ")
  color?: string;
  colors?: string[]; // gradient stops for the group placeholder
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = POLYZ_PHOTOS_READY && !failed;
  const stops = colors && colors.length > 1 ? colors : [color ?? '#2453D6', '#101628'];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showPhoto ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center"
          style={{ background: `linear-gradient(160deg, ${stops.join(', ')})` }}
        >
          <span className="select-none text-[clamp(28px,8vw,64px)] font-extrabold tracking-wide text-white/90 drop-shadow">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
