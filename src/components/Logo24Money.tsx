import React from 'react';

interface Logo24MoneyProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero';
  showText?: boolean;
  textColor?: string;
  variant?: 'dark' | 'light' | 'transparent';
  layout?: 'horizontal' | 'vertical';
}

export const Logo24Money: React.FC<Logo24MoneyProps> = ({
  className = '',
  size = 'md',
  showText = true,
  textColor,
  variant = 'dark',
  layout = 'horizontal'
}) => {
  // Dimension mapping
  const sizeMap = {
    xs: { icon: 28, text: 'text-[11px]', sub: 'text-[8px]', gap: 'gap-2' },
    sm: { icon: 38, text: 'text-sm', sub: 'text-[9px]', gap: 'gap-2.5' },
    md: { icon: 52, text: 'text-lg', sub: 'text-[10px]', gap: 'gap-3' },
    lg: { icon: 72, text: 'text-2xl', sub: 'text-xs', gap: 'gap-3.5' },
    xl: { icon: 96, text: 'text-3xl', sub: 'text-sm', gap: 'gap-4' },
    '2xl': { icon: 128, text: 'text-4xl', sub: 'text-base', gap: 'gap-4' },
    hero: { icon: 160, text: 'text-5xl', sub: 'text-lg', gap: 'gap-5' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex ${layout === 'vertical' ? 'flex-col items-center text-center' : 'items-center'} ${currentSize.gap} ${className}`}>
      {/* 24MONEY Official Logo Symbol (Emerald House + Gold 3D $ + Hot Pink Growth Arrow) */}
      <div 
        className={`relative flex items-center justify-center shrink-0 rounded-2xl overflow-hidden shadow-2xl transition-transform ${
          variant === 'dark' 
            ? 'bg-[#03070d] border border-emerald-500/30' 
            : variant === 'light' 
              ? 'bg-slate-950 border border-emerald-600/40' 
              : 'bg-black/95 border border-emerald-500/40'
        }`}
        style={{ width: currentSize.icon, height: currentSize.icon }}
      >
        <svg
          viewBox="0 0 240 240"
          className="w-full h-full p-1.5 drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Emerald Roof Gradient */}
            <linearGradient id="emeraldRoof" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="40%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>

            {/* Gold $ 3D Body Gradient */}
            <linearGradient id="goldDollarBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="25%" stopColor="#eab308" />
              <stop offset="60%" stopColor="#ca8a04" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            {/* Gold 3D Bevel Highlight */}
            <linearGradient id="goldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>

            {/* Pink Trend Line Arrow Gradient */}
            <linearGradient id="pinkArrow" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#d946ef" />
            </linearGradient>

            {/* Subtle Glow Filter */}
            <filter id="emeraldGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Deep Black Inner Canvas */}
          <rect width="240" height="240" rx="32" fill="#03070a" />

          {/* 1. Green House Roof Structure (Solid Thick Polygon) */}
          {/* Main Outer Roof Peak & Walls */}
          <path
            d="M 120 28 
               L 204 96 
               L 182 114 
               L 172 106 
               L 172 168 
               L 148 168 
               L 148 96 
               L 120 72 
               L 92 96 
               L 92 168 
               L 68 168 
               L 68 106 
               L 58 114 
               L 36 96 
               Z"
            fill="url(#emeraldRoof)"
            filter="url(#emeraldGlow)"
          />

          {/* Top Peak Bevel Highlight */}
          <path
            d="M 120 32 L 198 94 L 186 104 L 120 52 L 54 104 L 42 94 Z"
            fill="#34d399"
          />

          {/* 2. Gold 3D Shiny Dollar ($) Symbol inside the House */}
          {/* Double Vertical Pillars */}
          <rect x="113" y="66" width="5.5" height="96" rx="2.75" fill="url(#goldHighlight)" />
          <rect x="121.5" y="66" width="5.5" height="96" rx="2.75" fill="url(#goldHighlight)" />

          {/* Gold S-Curves */}
          <path
            d="M 152 94 
               C 152 78, 138 72, 120 72 
               C 100 72, 88 82, 88 95 
               C 88 110, 104 115, 120 119 
               C 138 123, 154 128, 154 144 
               C 154 160, 138 168, 120 168 
               C 96 168, 86 156, 86 142 
               L 102 141 
               C 103 150, 110 155, 120 155 
               C 131 155, 138 149, 138 142 
               C 138 130, 124 126, 110 122 
               C 92 117, 74 111, 74 94 
               C 74 77, 90 62, 118 62 
               C 138 62, 152 74, 153 89 
               Z"
            fill="url(#goldDollarBody)"
          />

          {/* 3D Bevel Outline on Gold $ */}
          <path
            d="M 148 92 
               C 148 80, 136 76, 120 76 
               C 104 76, 94 84, 94 94 
               C 94 105, 106 110, 120 114 
               C 138 119, 148 125, 148 139 
               C 148 152, 136 159, 120 159 
               C 105 159, 95 152, 94 143"
            stroke="#fef08a"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* 3. Pink Rising Line Chart + Nodes + Arrowhead */}
          {/* Chart Nodes (Circles) */}
          <circle cx="78" cy="182" r="8" fill="#f43f5e" />
          <circle cx="128" cy="198" r="8" fill="#f43f5e" />
          <circle cx="78" cy="182" r="4" fill="#ffffff" />
          <circle cx="128" cy="198" r="4" fill="#ffffff" />

          {/* Pink Growth Polyline */}
          <path
            d="M 48 206 L 78 182 L 128 198 L 194 138"
            stroke="url(#pinkArrow)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Pink Arrowhead Pointing Upwards */}
          <path
            d="M 168 136 L 198 134 L 196 164 Z"
            fill="#f43f5e"
          />
        </svg>
      </div>

      {/* 24MONEY Typography matching uploaded branding font */}
      {showText && (
        <div className={`flex flex-col ${layout === 'vertical' ? 'items-center mt-1' : 'items-start'} leading-tight`}>
          <div className={`font-black uppercase tracking-tight flex items-center ${currentSize.text} ${textColor || 'text-slate-900'}`}>
            <span className="text-emerald-500 font-extrabold">24</span>
            <span className="text-emerald-400 font-black tracking-normal ml-0.5">MONEY</span>
          </div>
          <span className={`font-extrabold uppercase tracking-widest text-slate-400 ${currentSize.sub}`}>
            Creative Assembly
          </span>
        </div>
      )}
    </div>
  );
};
