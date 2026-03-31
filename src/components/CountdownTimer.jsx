import { useState, useEffect } from 'react'

export default function CountdownTimer({ targetDate, label = "Quiz Starts In" }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date()
      if (diff <= 0) return setTime({ d: 0, h: 0, m: 0, s: 0 })
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTime({ d, h, m, s })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const units = [
    { label: 'Days', value: time.d },
    { label: 'Hours', value: time.h },
    { label: 'Mins', value: time.m },
    { label: 'Secs', value: time.s },
  ]

  return (
    <div className="text-center">
      <p className="font-sans text-sm uppercase tracking-widest text-ink-600 mb-6">{label}</p>
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        {units.map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-ink-900 rounded-2xl flex items-center justify-center shadow-warm-lg">
              <span className="font-display font-bold text-2xl sm:text-3xl text-cream-100 tabular-nums">
                {String(value).padStart(2, '0')}
              </span>
            </div>
            <span className="mt-2 text-xs font-sans text-ink-600 uppercase tracking-widest">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
