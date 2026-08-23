interface FaviconFlowerProps {
  size?: number
  className?: string
  style?: React.CSSProperties
}

export default function FaviconFlower({ size = 64, className = '', style }: FaviconFlowerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id="ffCenterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="65%" stopColor="#F2B73F" />
          <stop offset="100%" stopColor="#CB7C20" />
        </radialGradient>
        <radialGradient id="ffPetalGrad1" cx="50%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#FFB3C1" />
          <stop offset="55%" stopColor="#F47A95" />
          <stop offset="100%" stopColor="#D64567" />
        </radialGradient>
        <radialGradient id="ffPetalGrad2" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#FFCCD5" />
          <stop offset="65%" stopColor="#FB8CA4" />
          <stop offset="100%" stopColor="#E25679" />
        </radialGradient>
        <filter id="ffSoftShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#54121F" floodOpacity="0.25" />
        </filter>
      </defs>

      <g filter="url(#ffSoftShadow)">
        {/* Back petals */}
        <g transform="translate(32,32)">
          <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#ffPetalGrad1)" opacity="0.96" />
          <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#ffPetalGrad1)" opacity="0.96" transform="rotate(72)" />
          <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#ffPetalGrad1)" opacity="0.96" transform="rotate(144)" />
          <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#ffPetalGrad1)" opacity="0.96" transform="rotate(216)" />
          <ellipse cx="0" cy="-18" rx="8.5" ry="13" fill="url(#ffPetalGrad1)" opacity="0.96" transform="rotate(288)" />
        </g>

        {/* Front layered petals */}
        <g transform="translate(32,32) rotate(36)">
          <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#ffPetalGrad2)" />
          <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#ffPetalGrad2)" transform="rotate(72)" />
          <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#ffPetalGrad2)" transform="rotate(144)" />
          <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#ffPetalGrad2)" transform="rotate(216)" />
          <ellipse cx="0" cy="-16.5" rx="8" ry="12" fill="url(#ffPetalGrad2)" transform="rotate(288)" />
        </g>

        {/* Center pistil */}
        <circle cx="32" cy="32" r="7.5" fill="url(#ffCenterGlow)" />
        <circle cx="32" cy="32" r="4.2" fill="#FFF8D6" opacity="0.65" />

        {/* Center stamen dots */}
        <circle cx="32" cy="27.2" r="1.1" fill="#8B4D10" opacity="0.8" />
        <circle cx="36" cy="29" r="1.1" fill="#8B4D10" opacity="0.8" />
        <circle cx="36" cy="34.8" r="1.1" fill="#8B4D10" opacity="0.8" />
        <circle cx="32" cy="36.8" r="1.1" fill="#8B4D10" opacity="0.8" />
        <circle cx="28" cy="34.8" r="1.1" fill="#8B4D10" opacity="0.8" />
        <circle cx="28" cy="29" r="1.1" fill="#8B4D10" opacity="0.8" />
      </g>
    </svg>
  )
}
