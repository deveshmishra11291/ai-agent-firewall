import React from 'react';

// Static 128x128 tileable noise data URI (pre-encoded SVG avoids expensive live full-screen feTurbulence repaints)
const NOISE_TILE_BG =
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='128' height='128' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

export const StripeRainbowMotion: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft Low-Contrast White & Orange Ambient Glow Canvas (GPU transform-only, no live 100px+ CSS blur filters) */}
      <div className="absolute -top-[25%] -right-[15%] w-[135%] h-[135%] contain-paint">

        {/* Layer 1: Luminous Orange & Apricot Ambient Flare */}
        <div
          className="absolute inset-0 opacity-90 hero-blob-1"
          style={{
            background:
              'radial-gradient(ellipse 65% 58% at 62% 30%, rgba(255, 114, 53, 0.34) 0%, rgba(255, 140, 65, 0.24) 30%, rgba(255, 195, 145, 0.16) 56%, rgba(250, 248, 245, 0) 80%)',
          }}
        />

        {/* Layer 2: Delicate Peach & Sunset Amber Bloom */}
        <div
          className="absolute top-2 right-[18%] w-[860px] h-[680px] rounded-full opacity-85 hero-blob-2"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 138, 61, 0.30) 0%, rgba(255, 175, 110, 0.18) 42%, rgba(255, 215, 180, 0.06) 68%, transparent 82%)',
          }}
        />

        {/* Layer 3: Warm Apricot & Cream Center Glow */}
        <div
          className="absolute bottom-[18%] left-[28%] w-[780px] h-[600px] rounded-full opacity-75 hero-blob-3"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 155, 80, 0.25) 0%, rgba(255, 205, 160, 0.15) 45%, transparent 74%)',
          }}
        />

        {/* Layer 4: Lightweight Tiled Paper Grain Texture */}
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage: NOISE_TILE_BG,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />

        {/* Layer 5: Fine Modern Tech Gridlines */}
        <div
          className="absolute inset-0 opacity-[0.045] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FF6700 0.75px, transparent 0.75px), linear-gradient(to bottom, #FF6700 0.75px, transparent 0.75px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      {/* Smooth Bottom Dissolve into Theme Pure White Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(255,255,255,0.6) 100%)',
        }}
      />
    </div>
  );
};
