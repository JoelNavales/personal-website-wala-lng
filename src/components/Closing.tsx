import { closing, hero } from '../data/content'

interface ClosingProps {
  selectedDate?: string | null
}

export default function Closing({ selectedDate }: ClosingProps) {
  const footerText = selectedDate
    ? `Made for ${hero.herName} — ${selectedDate}`
    : closing.footer

  return (
    <section id="closing" className="relative overflow-hidden bg-charcoal px-6 py-32 text-center">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slower absolute -left-16 top-0 size-80 rounded-full bg-rose-deep/20 blur-[90px]" />
        <div className="animate-float-slow absolute -right-10 bottom-0 size-96 rounded-full bg-rose/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-2xl">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#bf7f7a" className="mx-auto mb-8">
          <path d="M12 21s-7.5-4.9-10-9.5C.5 8 2 4.5 5.3 4.5c2 0 3.3 1.2 4.7 3 1.4-1.8 2.7-3 4.7-3C18 4.5 19.5 8 22 11.5 19.5 16.1 12 21 12 21z" />
        </svg>
        <p className="font-display text-2xl font-normal italic leading-relaxed text-cream sm:text-3xl">
          {closing.message}
        </p>
        <p className="mt-10 font-display text-3xl italic text-rose-soft">— {closing.signature}</p>
      </div>

      <p className="relative mt-20 font-sans text-xs uppercase tracking-[0.3em] text-muted">
        {footerText}
      </p>
    </section>
  )
}
