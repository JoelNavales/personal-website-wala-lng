import { useState } from 'react'
import FaviconFlower from './FaviconFlower'

export default function PinkBouquet() {
  const [petals, setPetals] = useState<{ id: number; left: number; delay: number; x: string; rot: string; size: number }[]>([])

  const spawnPetals = () => {
    const newPetals = Array.from({ length: 14 }, (_, i) => ({
      id: Date.now() + i,
      left: 15 + Math.random() * 70,
      delay: Math.random() * 0.4,
      x: `${(Math.random() - 0.5) * 140}px`,
      rot: `${Math.random() * 360}deg`,
      size: 18 + Math.random() * 18,
    }))
    setPetals(newPetals)
  }

  return (
    <div className="relative mx-auto my-8 max-w-sm text-center">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 -top-6 flex items-center justify-center">
        <div className="size-64 rounded-full bg-rose-soft/50 blur-3xl" />
        <div className="size-48 rounded-full bg-rose-tint/80 blur-2xl" />
      </div>

      {/* Floating interactive flower petals when clicked */}
      {petals.map((p) => (
        <span
          key={p.id}
          className="animate-petal pointer-events-none absolute top-10 z-30"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            ['--x' as string]: p.x,
            ['--r' as string]: p.rot,
          }}
        >
          <FaviconFlower size={p.size} />
        </span>
      ))}

      {/* The Bouquet SVG */}
      <div
        onClick={spawnPetals}
        className="group relative z-10 mx-auto cursor-pointer transition-transform duration-500 hover:scale-[1.03]"
        title="Click to shower flowers"
      >
        <svg
          viewBox="0 0 340 380"
          className="mx-auto h-72 w-auto drop-shadow-[0_20px_35px_rgba(191,127,122,0.35)] sm:h-84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients for Wrap */}
            <linearGradient id="wrapGradBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ede3d5" />
              <stop offset="100%" stopColor="#dcd0be" />
            </linearGradient>
            <linearGradient id="wrapGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdf8f2" />
              <stop offset="50%" stopColor="#eedec9" />
              <stop offset="100%" stopColor="#dbcaa8" />
            </linearGradient>
            <linearGradient id="wrapGradRight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7eee2" />
              <stop offset="50%" stopColor="#e3d2bc" />
              <stop offset="100%" stopColor="#cdbb9f" />
            </linearGradient>

            {/* Gradients for Leaves */}
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9cb597" />
              <stop offset="100%" stopColor="#678462" />
            </linearGradient>
            <linearGradient id="leafGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7a9675" />
              <stop offset="100%" stopColor="#4f6b4b" />
            </linearGradient>

            {/* Flower Gradients matching Favicon */}
            <radialGradient id="centerGlowBq" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3B0" />
              <stop offset="65%" stopColor="#F2B73F" />
              <stop offset="100%" stopColor="#CB7C20" />
            </radialGradient>
            <radialGradient id="petalGrad1Bq" cx="50%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FFB3C1" />
              <stop offset="55%" stopColor="#F47A95" />
              <stop offset="100%" stopColor="#D64567" />
            </radialGradient>
            <radialGradient id="petalGrad2Bq" cx="50%" cy="20%" r="80%">
              <stop offset="0%" stopColor="#FFCCD5" />
              <stop offset="65%" stopColor="#FB8CA4" />
              <stop offset="100%" stopColor="#E25679" />
            </radialGradient>

            {/* Ribbon Gradients */}
            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e89aa4" />
              <stop offset="50%" stopColor="#bf7f7a" />
              <stop offset="100%" stopColor="#9a5a55" />
            </linearGradient>

            <filter id="shadowWrap" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2b2521" floodOpacity="0.15" />
            </filter>
            <filter id="flowerShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#54121F" floodOpacity="0.22" />
            </filter>

            {/* DEFINITION OF THE EXACT FAVICON FLOWER */}
            <g id="faviconFlowerDef">
              <g filter="url(#flowerShadow)">
                {/* Back petals */}
                <g>
                  <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#petalGrad1Bq)" opacity="0.96" />
                  <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#petalGrad1Bq)" opacity="0.96" transform="rotate(72)" />
                  <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#petalGrad1Bq)" opacity="0.96" transform="rotate(144)" />
                  <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#petalGrad1Bq)" opacity="0.96" transform="rotate(216)" />
                  <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#petalGrad1Bq)" opacity="0.96" transform="rotate(288)" />
                </g>

                {/* Front layered petals */}
                <g transform="rotate(36)">
                  <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#petalGrad2Bq)" />
                  <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#petalGrad2Bq)" transform="rotate(72)" />
                  <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#petalGrad2Bq)" transform="rotate(144)" />
                  <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#petalGrad2Bq)" transform="rotate(216)" />
                  <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#petalGrad2Bq)" transform="rotate(288)" />
                </g>

                {/* Center pistil */}
                <circle cx="0" cy="0" r="7.5" fill="url(#centerGlowBq)" />
                <circle cx="0" cy="0" r="4.2" fill="#FFF8D6" opacity="0.65" />

                {/* Center stamen dots */}
                <circle cx="0" cy="-4.8" r="1.1" fill="#8B4D10" opacity="0.8" />
                <circle cx="4" cy="-3" r="1.1" fill="#8B4D10" opacity="0.8" />
                <circle cx="4" cy="2.8" r="1.1" fill="#8B4D10" opacity="0.8" />
                <circle cx="0" cy="4.8" r="1.1" fill="#8B4D10" opacity="0.8" />
                <circle cx="-4" cy="2.8" r="1.1" fill="#8B4D10" opacity="0.8" />
                <circle cx="-4" cy="-3" r="1.1" fill="#8B4D10" opacity="0.8" />
              </g>
            </g>
          </defs>

          {/* BACKGROUND PAPER WRAP (Back Cone) */}
          <path
            d="M90 190 L170 365 L250 190 Q220 155 170 160 Q120 155 90 190 Z"
            fill="url(#wrapGradBack)"
          />

          {/* STEMS & EUCALYPTUS GREENERY (Background foliage) */}
          <g id="greenery">
            {/* Left eucalyptus branch */}
            <path d="M170 230 Q120 180 80 140" stroke="#5d7858" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="78" cy="138" rx="14" ry="9" transform="rotate(-35 78 138)" fill="url(#leafGrad)" />
            <ellipse cx="102" cy="155" rx="13" ry="8" transform="rotate(-20 102 155)" fill="url(#leafGradDark)" />
            <ellipse cx="120" cy="178" rx="12" ry="7" transform="rotate(-40 120 178)" fill="url(#leafGrad)" />
            <ellipse cx="65" cy="125" rx="10" ry="6" transform="rotate(-50 65 125)" fill="url(#leafGradDark)" />

            {/* Right eucalyptus branch */}
            <path d="M170 230 Q220 180 260 140" stroke="#5d7858" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="262" cy="138" rx="14" ry="9" transform="rotate(35 262 138)" fill="url(#leafGrad)" />
            <ellipse cx="238" cy="155" rx="13" ry="8" transform="rotate(20 238 155)" fill="url(#leafGradDark)" />
            <ellipse cx="220" cy="178" rx="12" ry="7" transform="rotate(40 220 178)" fill="url(#leafGrad)" />
            <ellipse cx="275" cy="125" rx="10" ry="6" transform="rotate(50 275 125)" fill="url(#leafGradDark)" />

            {/* Top center green sprigs */}
            <path d="M170 200 Q160 120 150 75" stroke="#5d7858" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="148" cy="72" rx="10" ry="6" transform="rotate(-15 148 72)" fill="url(#leafGrad)" />
            <ellipse cx="156" cy="95" rx="9" ry="5" transform="rotate(25 156 95)" fill="url(#leafGradDark)" />

            <path d="M170 200 Q180 120 190 75" stroke="#5d7858" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="192" cy="72" rx="10" ry="6" transform="rotate(15 192 72)" fill="url(#leafGrad)" />
            <ellipse cx="184" cy="95" rx="9" ry="5" transform="rotate(-25 184 95)" fill="url(#leafGradDark)" />

            {/* Stems leading down from flowers */}
            <path d="M115 120 Q145 190 170 250" stroke="#4f6b4b" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M225 120 Q195 190 170 250" stroke="#4f6b4b" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <path d="M170 100 L170 250" stroke="#4f6b4b" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </g>

          {/* CLUSTER OF FAVICON PINK FLOWERS */}
          <g id="faviconFlowersCluster">
            {/* Top Row Flowers */}
            <g transform="translate(170, 95) scale(1.15) rotate(10)">
              <use href="#faviconFlowerDef" />
            </g>
            <g transform="translate(115, 110) scale(1.1) rotate(-18)">
              <use href="#faviconFlowerDef" />
            </g>
            <g transform="translate(225, 110) scale(1.1) rotate(22)">
              <use href="#faviconFlowerDef" />
            </g>

            {/* Mid Row Flowers */}
            <g transform="translate(122, 160) scale(1.2) rotate(-8)">
              <use href="#faviconFlowerDef" />
            </g>
            <g transform="translate(218, 160) scale(1.2) rotate(14)">
              <use href="#faviconFlowerDef" />
            </g>

            {/* Side Accent Flowers */}
            <g transform="translate(92, 172) scale(0.9) rotate(-30)">
              <use href="#faviconFlowerDef" />
            </g>
            <g transform="translate(248, 172) scale(0.9) rotate(32)">
              <use href="#faviconFlowerDef" />
            </g>

            {/* Centerpiece Grand Favicon Flower */}
            <g transform="translate(170, 152) scale(1.38) rotate(4)">
              <use href="#faviconFlowerDef" />
            </g>
          </g>

          {/* FRONT BOUQUET PAPER WRAP (Overlapping Folded Flaps) */}
          <g filter="url(#shadowWrap)">
            {/* Left Flap */}
            <path
              d="M75 195 L170 370 L145 235 L65 210 Q70 200 75 195 Z"
              fill="url(#wrapGradLeft)"
            />
            {/* Right Main Fold (overlapping left) */}
            <path
              d="M265 195 L170 370 L115 225 Q170 215 265 195 Z"
              fill="url(#wrapGradRight)"
            />
            {/* Paper fold highlights & creases */}
            <path
              d="M170 370 L120 226"
              stroke="#baa485"
              strokeWidth="1.5"
              opacity="0.6"
            />
            <path
              d="M265 195 Q170 215 115 225"
              stroke="#fffbf7"
              strokeWidth="2"
              fill="none"
              opacity="0.8"
            />
          </g>

          {/* SILK SATIN RIBBON & BOW */}
          <g id="ribbon" transform="translate(170, 260)">
            {/* Ribbon Tails hanging down */}
            <path
              d="M-5 10 Q-25 50 -15 85 Q-10 65 0 50 Z"
              fill="url(#ribbonGrad)"
            />
            <path
              d="M5 10 Q25 50 18 85 Q10 65 0 50 Z"
              fill="url(#ribbonGrad)"
            />

            {/* Left Bow Loop */}
            <path
              d="M0 0 C-30 -25 -40 15 0 8 Z"
              fill="url(#ribbonGrad)"
            />
            <path
              d="M-3 -2 C-20 -15 -25 8 -3 5 Z"
              fill="#d98993"
              opacity="0.7"
            />

            {/* Right Bow Loop */}
            <path
              d="M0 0 C30 -25 40 15 0 8 Z"
              fill="url(#ribbonGrad)"
            />
            <path
              d="M3 -2 C20 -15 25 8 3 5 Z"
              fill="#d98993"
              opacity="0.7"
            />

            {/* Center Knot */}
            <ellipse cx="0" cy="4" rx="7" ry="6" fill="#9a5a55" />
            <ellipse cx="0" cy="3" rx="5.5" ry="4.5" fill="#e89aa4" />

            {/* Hanging Gift Tag */}
            <g transform="translate(14, 24) rotate(12)">
              <line x1="-10" y1="-18" x2="0" y2="0" stroke="#bf7f7a" strokeWidth="1.2" />
              <rect
                x="-4"
                y="0"
                width="64"
                height="32"
                rx="6"
                fill="#fffdfa"
                stroke="#e8c9c4"
                strokeWidth="1.2"
                filter="url(#shadowWrap)"
              />
              <circle cx="2" cy="16" r="2.5" fill="#baa485" />
              <text
                x="32"
                y="15"
                fill="#a86560"
                fontSize="7.5"
                fontFamily="sans-serif"
                fontWeight="600"
                textAnchor="middle"
                letterSpacing="0.05em"
              >
                FOR YOU
              </text>
              <text
                x="32"
                y="24"
                fill="#2b2521"
                fontSize="6"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                With All My Love 💕
              </text>
            </g>
          </g>

          {/* Little floating sparkles around the bouquet */}
          <g fill="#fca5b9" opacity="0.85">
            <path d="M60 160 Q65 160 65 155 Q65 160 70 160 Q65 160 65 165 Q65 160 60 160 Z" />
            <path d="M275 165 Q280 165 280 160 Q280 165 285 165 Q280 165 280 170 Q280 165 275 165 Z" />
            <path d="M170 40 Q174 40 174 36 Q174 40 178 40 Q174 40 174 44 Q174 40 170 40 Z" fill="#ffd5df" />
          </g>
        </svg>
      </div>

      <p className="mt-4 font-sans text-xs uppercase tracking-[0.25em] text-rose-deep">
        A pink bouquet just for you 💐
      </p>
      <p className="mt-1 font-sans text-[0.75rem] text-muted">
        (Tap the bouquet for extra flowers)
      </p>
    </div>
  )
}
