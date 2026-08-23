import type { Stop } from '../data/content'
import FaviconFlower from './FaviconFlower'

interface BulletinBoardProps {
  stops: Stop[]
  activeId: number | null
  onActivate: (id: number) => void
}

export default function BulletinBoard({ stops, activeId, onActivate }: BulletinBoardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border-4 border-[#c5b099] bg-[#ebdcc9] p-5 shadow-[0_30px_80px_-40px_rgba(43,37,33,0.5)] sm:p-7">
      {/* Corkboard texture layer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45 mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(#9e866f 1.2px, transparent 1.2px), radial-gradient(#9e866f 1.2px, #ebdcc9 1.2px)`,
          backgroundSize: '18px 18px',
          backgroundPosition: '0 0, 9px 9px',
        }}
      />
      {/* Board inner shadow */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_35px_rgba(74,66,59,0.22)]" />

      {/* Header Tape Banner */}
      <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#d8c5b0] pb-4">
        <div className="inline-flex items-center gap-2 rounded-md bg-[#e39aa4] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream shadow-sm">
          <span>📌 Itinerary Board</span>
        </div>
      </div>

      {/* Pinned Cards Grid */}
      <div className="relative z-10 grid gap-4 sm:grid-cols-2">
        {stops.map((stop, i) => {
          const isActive = activeId === stop.id
          const rotations = ['-rotate-1', 'rotate-1', '-rotate-1.5', 'rotate-1.5', '-rotate-1']
          const rotClass = rotations[i % rotations.length]

          return (
            <div
              key={stop.id}
              onClick={() => onActivate(stop.id)}
              className={`group relative cursor-pointer rounded-2xl border p-4 transition-all duration-300 ${rotClass} ${
                isActive
                  ? 'scale-[1.03] border-rose bg-[#fffdfa] shadow-[0_16px_36px_-12px_rgba(191,127,122,0.45)] ring-2 ring-rose/40 z-20'
                  : 'border-[#dacdc0] bg-[#faf6f0] shadow-[0_8px_20px_-8px_rgba(74,66,59,0.16)] hover:-translate-y-1 hover:border-rose-soft hover:bg-white z-10'
              }`}
            >
              {/* Pushpin at top center */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                <span
                  className={`inline-block size-4.5 rounded-full border-2 border-cream shadow-md transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? 'bg-rose-deep' : 'bg-[#c55d57]'
                  }`}
                />
              </div>

              {/* Card Header: Stop Number & Time */}
              <div className="mt-1 flex items-center justify-between border-b border-[#ebdcd0] pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${
                      isActive
                        ? 'bg-rose-deep text-cream'
                        : 'bg-[#ebdcd0] text-charcoal'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="font-sans text-[0.7rem] uppercase tracking-wider font-semibold text-rose-deep">
                    {stop.time}
                  </span>
                </div>
                {stop.tag && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-sans text-[0.65rem] font-medium tracking-wide ${
                      stop.tag.includes('SM Seaside')
                        ? 'bg-rose-tint text-rose-deep border border-rose-soft'
                        : 'bg-[#ede5d8] text-[#6d5f53]'
                    }`}
                  >
                    {stop.tag}
                  </span>
                )}
              </div>

              {/* Stop Name & Note */}
              <div className="mt-2.5">
                <h4 className="font-display text-lg font-medium text-charcoal flex items-center gap-1.5">
                  <span>{stop.icon || '📍'}</span>
                  <span>{stop.name}</span>
                </h4>
                <p className="mt-1 font-sans text-xs leading-relaxed text-ink/85">
                  {stop.note}
                </p>
              </div>
            </div>
          )
        })}

        {/* Pinned Cute Sticky Note on Board */}
        <div className="relative rounded-2xl border border-rose-soft/80 bg-[#fff6f7] p-4 shadow-[0_8px_20px_-8px_rgba(191,127,122,0.2)] rotate-1 flex flex-col justify-between">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
            <span className="inline-block size-4.5 rounded-full border-2 border-cream bg-[#e08b94] shadow-md" />
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-sans text-[0.7rem] uppercase tracking-wider font-semibold text-rose-deep">
              Special Note
            </span>
            <FaviconFlower size={20} />
          </div>
          <p className="mt-2 font-display text-sm italic text-charcoal leading-snug">
            "Just a Simple date night for us to enjoy bebe" ✨
          </p>
          <div className="mt-2 text-right">
            <span className="font-sans text-[0.65rem] text-muted uppercase tracking-widest">I love you</span>
          </div>
        </div>
      </div>
    </div>
  )
}
