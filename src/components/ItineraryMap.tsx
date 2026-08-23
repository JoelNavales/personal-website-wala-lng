import { useState } from 'react'
import { itinerary, stops } from '../data/content'
import BulletinBoard from './BulletinBoard'
import DateAvailability from './DateAvailability'

interface ItineraryMapProps {
  selectedDate: string | null
  onSelectDate: (date: string | null) => void
}

export default function ItineraryMap({ selectedDate, onSelectDate }: ItineraryMapProps) {
  const [activeId, setActiveId] = useState<number | null>(stops[0]?.id ?? null)

  return (
    <section id="itinerary" className="mx-auto max-w-5xl px-6 py-28 sm:py-36">
      <div className="text-center">
        <h2 className="font-display text-4xl font-medium italic text-charcoal sm:text-5xl">
          {itinerary.title}
        </h2>
        <p className="mt-3 font-sans text-base tracking-wide text-muted">
          {selectedDate ? `Date: ${selectedDate}` : 'Please choose a date to reveal our itinerary'}
        </p>
      </div>

      <DateAvailability selectedDate={selectedDate} onSelectDate={onSelectDate} />

      {/* Itinerary content - only visible after picking a date */}
      {selectedDate ? (
        <div
          className="mt-16 transition-all duration-700 ease-out"
          style={{ animation: 'pop-in 600ms cubic-bezier(0.16,1,0.3,1)' }}
        >
          <BulletinBoard
            stops={stops}
            activeId={activeId}
            onActivate={(id) => setActiveId(id)}
          />
        </div>
      ) : (
        <div className="mt-16 mx-auto max-w-md text-center rounded-3xl border border-dashed border-rose-soft/80 bg-cream-deep/40 px-8 py-14 shadow-sm">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-rose-tint text-rose-deep">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h3 className="font-display text-2xl font-medium italic text-charcoal">
            Itinerary is Waiting
          </h3>
          <p className="mt-2.5 font-sans text-sm leading-relaxed text-muted">
            Please pick or confirm a date above to unlock our itinerary board and stops for the day.
          </p>
        </div>
      )}
    </section>
  )
}
