import React from 'react';
import { motion } from 'framer-motion';

export const StripeRainbowMotion: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft Low-Contrast White & Orange Ambient Glow Canvas */}
      <div className="absolute -top-[25%] -right-[15%] w-[135%] h-[135%] transform-gpu">
        
        {/* Layer 1: Luminous Orange & Apricot Ambient Flare (Rich Warm Tone) */}
        <motion.div
          animate={{
            x: [0, 30, -25, 0],
            y: [0, -25, 20, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 opacity-90 blur-[100px] filter"
          style={{
            background: 'radial-gradient(ellipse at 60% 30%, rgba(255, 114, 53, 0.38) 0%, rgba(255, 140, 65, 0.28) 32%, rgba(255, 195, 145, 0.22) 58%, rgba(250, 248, 245, 0) 80%)',
          }}
        />

        {/* Layer 2: Delicate Peach & Sunset Amber Bloom */}
        <motion.div
          animate={{
            x: [-25, 35, -25],
            y: [20, -30, 20],
            scale: [0.95, 1.1, 0.95],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-2 right-1/4 w-[750px] h-[580px] rounded-full opacity-85 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(255, 138, 61, 0.36) 0%, rgba(255, 175, 110, 0.24) 45%, rgba(255, 215, 180, 0.1) 70%, transparent 85%)',
          }}
        />

        {/* Layer 3: Warm Apricot & Cream Center Glow */}
        <motion.div
          animate={{
            x: [25, -25, 25],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 left-1/3 w-[680px] h-[500px] rounded-full opacity-75 blur-[105px]"
          style={{
            background: 'radial-gradient(circle, rgba(255, 155, 80, 0.3) 0%, rgba(255, 205, 160, 0.22) 48%, transparent 75%)',
          }}
        />

        {/* Layer 4: Authentic Fine Paper / Poster Grain Texture */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14] mix-blend-multiply pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="heroGrainNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrainNoise)" />
        </svg>

        {/* Layer 5: Fine Modern Tech Gridlines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.045] mix-blend-multiply pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grainyGrid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke="#FF6700"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grainyGrid)" />
        </svg>

      </div>

      {/* Smooth Bottom Dissolve into Theme Pure White Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white pointer-events-none" />
      <div className="absolute inset-0 bg-radial from-transparent via-transparent to-white/60 pointer-events-none" />
    </div>
  );
};
