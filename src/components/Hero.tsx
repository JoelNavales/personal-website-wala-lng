import { useEffect, useState } from 'react'
import { hero } from '../data/content'

export default function Hero() {
  const titles = hero.nameTitles?.length ? hero.nameTitles : [hero.herName]
  const [titleIndex, setTitleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = titles[titleIndex]
    const typingSpeed = isDeleting ? 40 : 80
    const pauseDelay = isDeleting ? 300 : 1900

    if (!isDeleting && currentText === fullText) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseDelay)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && currentText === '') {
      setIsDeleting(false)
      setTitleIndex((prev) => (prev + 1) % titles.length)
      return
    }

    const timeout = setTimeout(() => {
      setCurrentText((prev) =>
        isDeleting ? fullText.slice(0, prev.length - 1) : fullText.slice(0, prev.length + 1),
      )
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, titleIndex, titles])

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      {/* Slow-floating ambient gradient shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute left-[8%] top-[12%] size-[28rem] rounded-full bg-rose-tint blur-[90px]" />
        <div className="animate-float-slower absolute right-[4%] top-[30%] size-[32rem] rounded-full bg-rose-soft/50 blur-[100px]" />
        <div className="animate-float-slow absolute bottom-[6%] left-[30%] size-80 rounded-full bg-cream-deep blur-[80px]" />
      </div>

      <div className="relative text-center max-w-4xl">
        <p className="mb-6 font-sans text-xs uppercase tracking-[0.4em] text-muted">For you</p>
        <h1 className="font-display text-[clamp(2.6rem,9vw,6.5rem)] font-medium italic leading-[1.08] text-charcoal min-h-[2.2em] flex items-center justify-center flex-wrap">
          <span>{currentText}</span>
          <span className="animate-pulse inline-block text-rose ml-1 font-light opacity-80 select-none">|</span>
        </h1>
        <p className="mx-auto mt-8 max-w-md font-sans text-lg leading-relaxed text-ink">
          {hero.line}
        </p>
      </div>

      <a
        href="#reasons"
        className="animate-bob absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors duration-300 hover:text-rose-deep"
        aria-label="Scroll down"
      >
        <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em]">Read on</span>
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
          <path d="M10 2v18M4 15l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}
