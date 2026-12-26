import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { VisualAsset } from '../types/food';

interface DishVisualProps {
  visual: VisualAsset;
  alt: string;
  className?: string;
  roundedClass?: string;
}

const CulinaryArtwork: React.FC<{ variant: Extract<VisualAsset, { kind: 'artwork' }>['variant'] }> = ({
  variant,
}) => {
  switch (variant) {
    case 'gulab-jamun':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF8EE] via-[#FCEBD5] to-[#F7D9B8] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <defs>
              <radialGradient id="brassBowl" cx="50%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#F5C469" />
                <stop offset="65%" stopColor="#C98A2C" />
                <stop offset="100%" stopColor="#8E5B14" />
              </radialGradient>
              <radialGradient id="jamunBall" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#A94A22" />
                <stop offset="60%" stopColor="#6D260E" />
                <stop offset="100%" stopColor="#3B1105" />
              </radialGradient>
            </defs>
            <ellipse cx="80" cy="96" rx="52" ry="12" fill="#D9B99B" opacity="0.45" />
            <path d="M28 60 Q28 96 80 96 Q132 96 132 60 Z" fill="url(#brassBowl)" />
            <ellipse cx="80" cy="60" rx="52" ry="16" fill="#F2AA4C" />
            <ellipse cx="80" cy="61" rx="45" ry="12" fill="#D97824" opacity="0.85" />
            <circle cx="60" cy="57" r="15" fill="url(#jamunBall)" />
            <circle cx="96" cy="56" r="15" fill="url(#jamunBall)" />
            <circle cx="78" cy="48" r="16" fill="url(#jamunBall)" />
            <ellipse cx="55" cy="51" rx="4" ry="2.2" fill="#E89A62" opacity="0.55" />
            <ellipse cx="73" cy="41" rx="4.5" ry="2.4" fill="#E89A62" opacity="0.55" />
            <ellipse cx="91" cy="50" rx="4" ry="2.2" fill="#E89A62" opacity="0.55" />
            {/* Pistachio & Saffron garnish */}
            <rect x="74" y="37" width="6" height="3" rx="1.5" fill="#77A345" transform="rotate(-18 77 38)" />
            <rect x="81" y="39" width="5" height="2.5" rx="1.2" fill="#E84B20" transform="rotate(24 83 40)" />
            <rect x="57" y="48" width="5" height="2.5" rx="1.2" fill="#89B555" transform="rotate(15 59 49)" />
          </svg>
        </div>
      );
    case 'choco-lava':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FDF6F0] via-[#F7EAE1] to-[#EED9CB] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <ellipse cx="80" cy="95" rx="54" ry="12" fill="#FFFFFF" />
            <ellipse cx="80" cy="95" rx="48" ry="10" fill="#F1E5DC" />
            <path d="M46 86 L53 45 Q80 39 107 45 L114 86 Q80 94 46 86 Z" fill="#3D2016" />
            <ellipse cx="80" cy="45" rx="27" ry="8" fill="#522B1E" />
            {/* Molten chocolate pour */}
            <path d="M68 45 Q80 56 92 45 Q96 68 88 82 Q82 70 76 86 Q68 74 68 45 Z" fill="#210E08" />
            <circle cx="96" cy="40" r="6" fill="#C8292F" />
            <circle cx="104" cy="43" r="5" fill="#DF3D43" />
            <path d="M95 34 Q99 28 105 33 Q100 37 95 34 Z" fill="#5B9242" />
          </svg>
        </div>
      );
    case 'rose-falooda':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF4F6] via-[#FCE4EC] to-[#F7D1DD] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <ellipse cx="80" cy="102" rx="28" ry="6" fill="#E3B3C3" opacity="0.5" />
            <path d="M58 28 L102 28 L94 96 Q80 102 66 96 Z" fill="#FFFFFF" opacity="0.85" />
            <path d="M62 56 L98 56 L92 94 Q80 99 68 94 Z" fill="#F27D9D" />
            <path d="M60 38 L100 38 L98 58 L62 58 Z" fill="#FFF3DF" />
            <circle cx="80" cy="30" r="14" fill="#FFF8EE" />
            <circle cx="75" cy="24" r="3" fill="#8DB85B" />
            <circle cx="86" cy="27" r="2.5" fill="#E84B20" />
            <line x1="92" y1="12" x2="84" y2="48" stroke="#E84B20" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'mango-lassi':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF8E8] via-[#FDECC8] to-[#F9DBA0] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <ellipse cx="80" cy="102" rx="30" ry="7" fill="#DDB87B" opacity="0.45" />
            <path d="M56 28 L104 28 L96 96 Q80 102 64 96 Z" fill="#FFFFFF" opacity="0.7" />
            <path d="M59 38 L101 38 L94 93 Q80 98 66 93 Z" fill="#F6A623" />
            <ellipse cx="80" cy="38" rx="21" ry="6" fill="#FFCA57" />
            <ellipse cx="80" cy="36" rx="14" ry="4" fill="#FFF6DC" />
            <rect x="74" y="34" width="5" height="2.5" rx="1" fill="#77A345" transform="rotate(-14 76 35)" />
            <rect x="82" y="35" width="5" height="2" rx="1" fill="#E84B20" transform="rotate(20 84 36)" />
            <path d="M92 14 L84 44" stroke="#E84B20" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'cold-brew':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FAF3EC] via-[#F1E2D3] to-[#E5CEB9] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <ellipse cx="80" cy="102" rx="28" ry="6" fill="#C2A388" opacity="0.45" />
            <path d="M58 26 L102 26 L96 96 Q80 101 64 96 Z" fill="#FFFFFF" opacity="0.78" />
            <path d="M61 48 L99 48 L94 93 Q80 98 66 93 Z" fill="#4E2A1A" />
            <path d="M60 35 L100 35 L99 52 Q80 57 61 52 Z" fill="#D4A373" />
            <rect x="68" y="42" width="11" height="10" rx="2" fill="#FFFFFF" opacity="0.4" transform="rotate(-12 73 47)" />
            <rect x="82" y="44" width="10" height="10" rx="2" fill="#FFFFFF" opacity="0.35" transform="rotate(14 87 49)" />
            <ellipse cx="80" cy="34" rx="19" ry="5.5" fill="#FFF7EE" />
            <path d="M94 12 L84 46" stroke="#1F1815" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'masala-chai':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF7EC] via-[#F9E7D2] to-[#F0D3B4] flex items-center justify-center p-2">
          <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" aria-hidden="true">
            <ellipse cx="80" cy="98" rx="36" ry="8" fill="#CCA885" opacity="0.45" />
            <path d="M52 44 L108 44 L100 90 Q80 98 60 90 Z" fill="#C46A3C" />
            <ellipse cx="80" cy="44" rx="28" ry="8" fill="#9E4E27" />
            <ellipse cx="80" cy="45" rx="24" ry="6.5" fill="#D78E53" />
            <path d="M68 28 Q71 21 67 14" stroke="#E84B20" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />
            <path d="M80 26 Q83 18 79 11" stroke="#E84B20" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />
            <path d="M92 28 Q95 21 91 14" stroke="#E84B20" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />
            <ellipse cx="76" cy="44" rx="3.5" ry="2" fill="#6F8C42" />
          </svg>
        </div>
      );
  }
};

export const DishVisual: React.FC<DishVisualProps> = ({
  visual,
  alt,
  className = '',
  roundedClass = 'rounded-xl',
}) => {
  const [failed, setFailed] = useState(false);

  if (visual.kind === 'artwork' || failed) {
    if (visual.kind === 'artwork') {
      return (
        <div className={`overflow-hidden ${roundedClass} ${className}`}>
          <CulinaryArtwork variant={visual.variant} />
        </div>
      );
    }
    return (
      <div
        className={`overflow-hidden ${roundedClass} ${className} bg-gradient-to-br from-[#FDE7D4] to-[#F7D2B4] flex flex-col items-center justify-center p-3 text-center`}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#E84B20] mb-1" />
        <span className="text-[11px] font-semibold text-[#1F1815] line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#FAF6F2] ${roundedClass} ${className}`}>
      <img
        src={visual.src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition: visual.objectPosition ?? 'center' }}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};
