import { useState } from 'react';
import { CatalogProduct } from '../data/catalog';

interface ProductVisualProps {
  product: CatalogProduct;
  className?: string;
}

function TechnicalSvgSchematic({ product }: { product: CatalogProduct }) {
  const strokeColor = '#141517';
  const accentColor = '#D9481E';

  switch (product.visualType) {
    case 'camera':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="38" y="48" width="164" height="96" rx="8" stroke={strokeColor} strokeWidth="2.2" />
          <path d="M84 48 L96 30 H144 L156 48" stroke={strokeColor} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="52" y="38" width="22" height="10" rx="2" stroke={strokeColor} strokeWidth="1.8" />
          <circle cx="120" cy="96" r="34" stroke={strokeColor} strokeWidth="2.2" />
          <circle cx="120" cy="96" r="24" stroke={strokeColor} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="120" cy="96" r="12" stroke={accentColor} strokeWidth="2" />
          <rect x="166" y="60" width="22" height="12" rx="2" stroke={strokeColor} strokeWidth="1.5" />
          <circle cx="176" cy="40" r="4" fill={accentColor} />
        </svg>
      );
    case 'lens':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="64" y="40" width="112" height="100" rx="6" stroke={strokeColor} strokeWidth="2.2" />
          <line x1="64" y1="62" x2="176" y2="62" stroke={strokeColor} strokeWidth="1.6" />
          <line x1="64" y1="116" x2="176" y2="116" stroke={strokeColor} strokeWidth="1.6" />
          <line x1="64" y1="74" x2="176" y2="74" stroke={accentColor} strokeWidth="2.2" />
          {[74, 84, 94, 104, 114, 124, 134, 144, 154, 164].map((x) => (
            <line key={x} x1={x} y1="84" x2={x} y2="106" stroke={strokeColor} strokeWidth="1.3" opacity="0.6" />
          ))}
          <path d="M54 40 H186 V48 H54 Z" stroke={strokeColor} strokeWidth="1.8" />
        </svg>
      );
    case 'gimbal':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M120 156 V108" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M120 144 L96 164 M120 144 L144 164" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M120 108 H156 V56 H96 V76" stroke={strokeColor} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="88" y="64" width="46" height="32" rx="4" stroke={strokeColor} strokeWidth="2" />
          <circle cx="156" cy="108" r="7" fill={accentColor} />
          <circle cx="156" cy="56" r="6" stroke={strokeColor} strokeWidth="2" fill="#F2F1ED" />
        </svg>
      );
    case 'drone':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="98" y="74" width="44" height="34" rx="8" stroke={strokeColor} strokeWidth="2.2" />
          <path d="M98 82 L58 56 M142 82 L182 56 M98 100 L58 126 M142 100 L182 126" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="58" cy="56" r="22" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="182" cy="56" r="22" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="58" cy="126" r="22" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="182" cy="126" r="22" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="120" cy="91" r="7" stroke={accentColor} strokeWidth="2" />
        </svg>
      );
    case 'light':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="66" y="64" width="66" height="44" rx="5" stroke={strokeColor} strokeWidth="2.2" />
          <path d="M132 68 L174 44 V128 L132 104 Z" stroke={strokeColor} strokeWidth="2" strokeLinejoin="round" />
          <line x1="99" y1="108" x2="99" y2="156" stroke={strokeColor} strokeWidth="2.4" />
          <line x1="78" y1="156" x2="120" y2="156" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="86" cy="86" r="7" stroke={accentColor} strokeWidth="2" />
        </svg>
      );
    case 'mic':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="64" y="48" width="44" height="78" rx="6" stroke={strokeColor} strokeWidth="2.2" />
          <rect x="132" y="48" width="44" height="78" rx="6" stroke={strokeColor} strokeWidth="2.2" />
          <rect x="76" y="64" width="20" height="24" rx="2" stroke={strokeColor} strokeWidth="1.6" />
          <circle cx="86" cy="108" r="4" fill={accentColor} />
          <path d="M144 74 H164 M144 86 H164 M144 98 H156" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'memory':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <path d="M84 34 H142 L162 54 V146 H84 Z" stroke={strokeColor} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="96" y="68" width="54" height="44" rx="3" stroke={strokeColor} strokeWidth="1.6" />
          <line x1="98" y1="126" x2="148" y2="126" stroke={accentColor} strokeWidth="2.4" />
          <text x="106" y="95" fill={strokeColor} fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            V90
          </text>
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="78" y="46" width="84" height="96" rx="6" stroke={strokeColor} strokeWidth="2.2" />
          <rect x="96" y="36" width="48" height="10" rx="2" stroke={strokeColor} strokeWidth="1.8" />
          <path d="M124 70 L108 96 H122 L116 120 L134 92 H120 Z" stroke={accentColor} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'tripod':
    default:
      return (
        <svg viewBox="0 0 240 180" className="w-40 h-28" fill="none" aria-hidden="true">
          <rect x="106" y="34" width="28" height="18" rx="3" stroke={strokeColor} strokeWidth="2.2" />
          <line x1="120" y1="52" x2="120" y2="148" stroke={strokeColor} strokeWidth="2.2" />
          <line x1="112" y1="62" x2="66" y2="150" stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="128" y1="62" x2="174" y2="150" stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="120" cy="43" r="3.5" fill={accentColor} />
        </svg>
      );
  }
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#ECEAE4] ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-[#EFECE6] px-4 py-6 ${className}`}
    >
      <TechnicalSvgSchematic product={product} />
      <span className="mt-2 font-mono-tabular text-[11px] tracking-wide text-[#141517]/55 uppercase">
        {product.brand} {product.mount ? `· ${product.mount}` : ''}
      </span>
    </div>
  );
}
