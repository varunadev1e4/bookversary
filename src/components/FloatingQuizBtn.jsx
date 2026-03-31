import { Link, useLocation } from 'react-router-dom'
import { Zap } from 'lucide-react'

export default function FloatingQuizBtn() {
  const { pathname } = useLocation()
  if (pathname === '/trivia') return null

  return (
    <Link
      to="/trivia"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3 bg-amber-gold text-cream-50 font-sans font-semibold text-sm rounded-full shadow-warm-xl hover:bg-amber-light hover:-translate-y-1 transition-all duration-300 animate-float"
    >
      <Zap size={16} className="fill-cream-50" />
      Join Quiz
    </Link>
  )
}
