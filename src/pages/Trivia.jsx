import { ExternalLink, Users, BookOpen, Zap } from 'lucide-react'
import CountdownTimer from '../components/CountdownTimer'

const steps = [
  { num: '1', title: 'Open Kahoot!', desc: 'Go to kahoot.it on your phone or laptop.' },
  { num: '2', title: 'Enter the Code', desc: 'Type the game PIN shown below and hit "Enter".' },
  { num: '3', title: 'Set Your Nickname', desc: 'Use your real first name — it helps with scoring.' },
  { num: '4', title: 'Wait for Host', desc: 'The quiz starts when the host launches it. Stay on screen!' },
]

const categories = [
  'Classic Literature', 'Modern Fiction', 'Indian Authors', 'Book-to-Film',
  'Famous First Lines', 'Author Trivia', 'Genres & Styles', 'Wild Card',
]

// Set this to the actual quiz start time
const QUIZ_START = '2025-03-15T10:50:00'

export default function Trivia() {
  return (
    <div>
      <div className="page-header bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FFF8F0' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")` }}
        />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-amber-gold text-2xl mb-4">⚡</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-100 mb-4">Literary Trivia</h1>
          <p className="font-body text-cream-300 text-lg">Powered by Kahoot! · Join in and compete!</p>
        </div>
      </div>

      {/* Main Quiz Code Section */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-6">Game PIN</p>
          <div className="bg-ink-900 rounded-3xl p-10 md:p-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-gold via-amber-light to-amber-gold" />
            <p className="font-sans text-sm text-cream-300 uppercase tracking-widest mb-4">Enter this code at kahoot.it</p>
            <div className="font-display font-bold text-6xl md:text-8xl text-amber-gold tracking-[0.2em] mb-6 tabular-nums">
              123456
            </div>
            <p className="font-sans text-xs text-cream-300/60 mb-8">Code updates 5 minutes before quiz start</p>
            <a
              href="https://kahoot.it"
              target="_blank"
              rel="noreferrer"
              className="btn-gold text-lg px-10 py-4"
            >
              <Zap size={20} className="fill-cream-50" />
              Join at kahoot.it
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Countdown */}
          <div className="card p-8">
            <CountdownTimer targetDate={QUIZ_START} label="Quiz Starts In" />
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-12 px-4 bg-cream-200/40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">How to Join</p>
            <h2 className="section-title">Four Easy Steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="card text-center">
                <div className="w-12 h-12 bg-ink-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-bold text-amber-gold text-xl">{num}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-ink-900 mb-2">{title}</h3>
                <p className="font-sans text-sm text-ink-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">Today's Topics</p>
          <h2 className="section-title">Quiz Categories</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <div key={cat}
              className="p-4 rounded-2xl text-center border border-cream-200 bg-cream-50 hover:bg-ink-900 hover:border-ink-900 hover:text-cream-100 transition-all duration-300 cursor-default group">
              <div className="text-2xl mb-2">
                {['📖', '✨', '🌍', '🎬', '💬', '✍️', '🔤', '🎲'][i]}
              </div>
              <p className="font-sans text-xs font-medium text-ink-700 group-hover:text-cream-200">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Info footer */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: Users, label: '50 players max', desc: 'All members welcome' },
            { icon: BookOpen, label: '15 questions', desc: 'Per round' },
            { icon: Zap, label: '20 seconds', desc: 'Per question' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="card flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-pale rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-amber-gold" />
              </div>
              <div>
                <div className="font-display font-semibold text-ink-900 text-lg">{label}</div>
                <div className="font-sans text-xs text-ink-600">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
