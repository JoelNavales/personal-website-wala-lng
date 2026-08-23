import { useState } from 'react'
import LockScreen from './components/LockScreen'
import Hero from './components/Hero'
import ReasonsList from './components/ReasonsList'
import ItineraryMap from './components/ItineraryMap'
import Closing from './components/Closing'

export default function App() {
  // TODO: replace with Supabase session check
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      {!isUnlocked && <LockScreen onUnlock={() => setIsUnlocked(true)} />}

      {isUnlocked && (
        <main>
          <Hero />
          <ReasonsList />
          <ItineraryMap
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          <Closing selectedDate={selectedDate} />
        </main>
      )}
    </div>
  )
}
