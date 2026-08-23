import type { Stop } from '../data/content'

interface MapPinProps {
  stop: Stop
  index: number
  active: boolean
  onActivate: () => void
}

export default function MapPin({ stop, index, active, onActivate }: MapPinProps) {
  const isNearTop = stop.y < 38

  return (
    <button
      onClick={onActivate}
      onMouseEnter={onActivate}
      aria-label={`Stop ${index + 1}: ${stop.name}`}
      className="group absolute -translate-x-1/2 -translate-y-full focus:outline-none cursor-pointer"
      style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
    >
      <span
        className={`flex size-9 items-center justify-center rounded-full border-2 border-cream font-sans text-sm font-semibold shadow-[0_8px_20px_-6px_rgba(43,37,33,0.5)] transition-all duration-300 ${
          active
            ? 'animate-pin-pulse scale-110 bg-rose-deep text-cream'
            : 'bg-charcoal text-cream group-hover:bg-rose'
        }`}
      >
        {index + 1}
      </span>
      {/* pin stem */}
      <span
        className={`absolute left-1/2 top-full h-2 w-0.5 -translate-x-1/2 transition-colors duration-300 ${
          active ? 'bg-rose-deep' : 'bg-charcoal'
        }`}
      />

      {active && (
        <div
          className={`absolute left-1/2 z-30 w-48 -translate-x-1/2 rounded-2xl border border-rose-soft bg-cream px-4 py-3 text-left shadow-[0_16px_40px_-16px_rgba(43,37,33,0.5)] ${
            isNearTop
              ? 'top-[calc(100%+0.8rem)]'
              : 'bottom-[calc(100%+0.65rem)]'
          }`}
        >
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-rose-deep">
            {stop.time}
          </p>
          <p className="mt-0.5 font-display text-base font-medium text-charcoal">{stop.name}</p>
          <p className="mt-1 font-sans text-xs leading-snug text-muted">{stop.note}</p>
          {isNearTop ? (
            <span className="absolute left-1/2 bottom-full size-3 -translate-x-1/2 translate-y-1/2 rotate-45 border-l border-t border-rose-soft bg-cream" />
          ) : (
            <span className="absolute left-1/2 top-full size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-rose-soft bg-cream" />
          )}
        </div>
      )}
    </button>
  )
}
