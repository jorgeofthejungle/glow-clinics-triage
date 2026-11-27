import { useState } from 'react';
import type { TreatmentId } from '../engine/types';

interface TreatmentArtworkProps {
  treatmentId: TreatmentId;
  className?: string;
}

const TREATMENT_PHOTOS: Record<TreatmentId, { src: string; alt: string }> = {
  hydrafacial: {
    src: '/images/hydrafacial.jpg',
    alt: 'HydraFacial Deluxe clinical hydration treatment',
  },
  botox: {
    src: '/images/botox.jpg',
    alt: 'Precision Neuromodulators aesthetic consultation',
  },
  morpheus8: {
    src: '/images/morpheus8.jpg',
    alt: 'Morpheus8 RF Microneedling skin remodeling treatment',
  },
};

function FallbackSvg({
  treatmentId,
  className,
}: {
  treatmentId: TreatmentId;
  className: string;
}) {
  if (treatmentId === 'hydrafacial') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#F5EFE6] via-[#EFE7DC] to-[#DCE8E2] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
          <defs>
            <radialGradient id="hfGlow" cx="65%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#C5A880" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#4A6B5D" stopOpacity="0.15" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill="url(#hfGlow)" />
          <circle cx="290" cy="85" r="78" fill="#FFFFFF" fillOpacity="0.45" />
          <circle cx="290" cy="85" r="52" stroke="#C5A880" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    );
  }

  if (treatmentId === 'botox') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F2EBE1] to-[#E5D7C5] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
          <rect width="400" height="260" fill="#F5EFE6" />
          <circle
            cx="235"
            cy="96"
            r="36"
            stroke="#C5A880"
            strokeWidth="1.2"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <circle cx="235" cy="96" r="4.5" fill="#1A1816" fillOpacity="0.7" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#23201D] via-[#2F2A25] to-[#4A3E31] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 260" className="w-full h-full object-cover">
        <rect width="400" height="260" fill="#23201D" />
        <rect
          x="150"
          y="38"
          width="210"
          height="152"
          rx="16"
          stroke="#C5A880"
          strokeWidth="1"
          strokeOpacity="0.35"
          fill="none"
        />
      </svg>
    </div>
  );
}

export function TreatmentArtwork({ treatmentId, className = '' }: TreatmentArtworkProps) {
  const [failed, setFailed] = useState(false);
  const photo = TREATMENT_PHOTOS[treatmentId];

  if (failed) {
    return <FallbackSvg treatmentId={treatmentId} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-glow-sand/30 ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
