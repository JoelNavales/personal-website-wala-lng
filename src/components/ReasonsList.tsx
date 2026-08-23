import { useEffect, useMemo, useState } from 'react'
import { reasons, reasonsSection } from '../data/content'
import ReasonCard from './ReasonCard'
import PinkBouquet from './PinkBouquet'
import FaviconFlower from './FaviconFlower'

function HeartBurst() {
  const items = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        rot: `${Math.random() * 60 - 30}deg`,
        size: 18 + Math.random() * 22,
        hue: Math.random() > 0.5 ? '#bf7f7a' : '#e8c9c4',
        isFlower: i % 2 === 0,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {items.map((h) => (
        <span
          key={h.id}
          className="animate-heart absolute bottom-1/3"
          style={{ left: `${h.left}%`, animationDelay: `${h.delay}s`, ['--r' as string]: h.rot }}
        >
          {h.isFlower ? (
            <FaviconFlower size={h.size} />
          ) : (
            <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill={h.hue}>
              <path d="M12 21s-7.5-4.9-10-9.5C.5 8 2 4.5 5.3 4.5c2 0 3.3 1.2 4.7 3 1.4-1.8 2.7-3 4.7-3C18 4.5 19.5 8 22 11.5 19.5 16.1 12 21 12 21z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  )
}

export default function ReasonsList() {
  const [openId, setOpenId] = useState<number | null>(null)
  const [read, setRead] = useState<Set<number>>(new Set())
  const [forgiven, setForgiven] = useState(false)
  const [burst, setBurst] = useState(false)

  const allRead = read.size === reasons.length
  const openReason = reasons.find((r) => r.id === openId) ?? null

  const open = (id: number) => {
    setOpenId(id)
    setRead((prev) => new Set(prev).add(id))
  }

  // Close the lightbox on Escape and lock body scroll while open.
  useEffect(() => {
    if (openId === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenId(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openId])

  const forgive = () => {
    setBurst(true)
    setTimeout(() => setForgiven(true), 900)
  }

  return (
    <section id="reasons" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      {burst && !forgiven && <HeartBurst />}

      <div className="text-center">
        <p className="mb-4 font-sans text-xs uppercase tracking-[0.35em] text-rose-deep">
          The heart of it
        </p>
        <h2 className="font-display text-4xl font-medium italic text-charcoal sm:text-5xl">
          {reasonsSection.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-md font-sans text-base leading-relaxed text-muted">
          {reasonsSection.subheading}
        </p>
      </div>

      {!forgiven && (
        <div className="mt-14 flex items-center gap-4">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-muted">
            {read.size} of {reasons.length} read
          </span>
          <div className="h-px flex-1 overflow-hidden bg-rose-soft/50">
            <div
              className="h-full bg-rose transition-all duration-500 ease-out"
              style={{ width: `${(read.size / reasons.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {forgiven ? (
        <div
          className="mt-16 rounded-3xl border border-rose/50 bg-cream-deep px-8 py-16 text-center shadow-[0_24px_60px_-40px_rgba(43,37,33,0.45)]"
          style={{ animation: 'pop-in 600ms cubic-bezier(0.16,1,0.3,1)' }}
        >
          <h3 className="font-display text-3xl font-medium italic text-rose-deep sm:text-4xl">
            {reasonsSection.thankYouHeading}
          </h3>
          <p className="mx-auto mt-5 max-w-md font-sans text-base leading-relaxed text-ink">
            {reasonsSection.thankYouBody}
          </p>
          <PinkBouquet />
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {reasons.map((reason, i) => (
              <ReasonCard
                key={reason.id}
                reason={reason}
                index={i}
                isRead={read.has(reason.id)}
                onOpen={() => open(reason.id)}
              />
            ))}
          </div>

          <div
            className={`overflow-hidden transition-all duration-700 ease-out ${
              allRead ? 'mt-8 max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="rounded-3xl border border-rose/50 bg-charcoal px-8 py-12 text-center sm:px-12">
              <p className="mx-auto max-w-xl font-display text-xl font-normal italic leading-relaxed text-cream sm:text-2xl">
                {reasonsSection.finalMessage}
              </p>
              <button
                onClick={forgive}
                className="mt-9 rounded-full bg-rose px-9 py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rose-soft hover:text-charcoal"
              >
                {reasonsSection.forgiveButton}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Lightbox — one reason open at a time */}
      {openReason && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          aria-label={openReason.title}
        >
          <button
            aria-label="Close"
            onClick={() => setOpenId(null)}
            className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
            style={{ animation: 'fade-in 300ms ease-out' }}
          />
          <div
            className="relative w-full max-w-lg rounded-3xl border border-rose-soft/60 bg-cream px-8 py-12 text-center shadow-[0_40px_100px_-40px_rgba(43,37,33,0.6)] sm:px-12"
            style={{ animation: 'pop-in 400ms cubic-bezier(0.16,1,0.3,1)' }}
          >
            <button
              onClick={() => setOpenId(null)}
              aria-label="Close"
              className="absolute right-5 top-5 text-muted transition-colors duration-300 hover:text-rose-deep"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <span className="font-display text-5xl italic text-rose-deep">
              {String(reasons.findIndex((r) => r.id === openReason.id) + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 font-display text-2xl font-medium text-charcoal sm:text-3xl">
              {openReason.title}
            </h3>
            <p className="mx-auto mt-5 max-w-md font-sans text-base leading-relaxed text-ink">
              {openReason.body}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
