import { useState } from 'react'
import { Trophy, Quote, Star, Zap, Heart, BookOpen, RefreshCw } from 'lucide-react'

const liveUpdates = [
  {
    id: 1, type: 'winner', time: '2:15 PM', icon: Trophy, iconBg: 'bg-amber-gold',
    tag: 'Award', highlight: true,
    title: 'Top Reader — Priya Mehta! 🥇',
    body: 'With 18 books read in Year 1, Priya takes home the Top Reader award. She credits "ruthless commute reading" and "no social media on Sundays."',
  },
  {
    id: 2, type: 'winner', time: '2:22 PM', icon: Zap, iconBg: 'bg-ink-900',
    tag: 'Trivia',
    title: 'Rapid Fire Champion — Rahul K. wins! ⚡',
    body: 'In a nail-biting final round, Rahul answered 8 consecutive questions correctly. He remains humble: "I just re-read everything we discussed this year."',
  },
  {
    id: 3, type: 'quote', time: '11:55 AM', icon: Quote, iconBg: 'bg-sage',
    tag: 'Open Mic',
    title: 'Kavya reads a passage that silenced the room',
    body: '"She chose the passage from our October read that made everyone cry in the group chat. Standing ovation. Tissues passed around. Nobody apologised."',
  },
  {
    id: 4, type: 'moment', time: '12:40 PM', icon: Heart, iconBg: 'bg-ink-700',
    tag: 'Moment',
    title: 'Heart of the Bookies — Nandini Prasad 💛',
    body: 'Voted by all 50 members. Nandini organised 12 events, remembered everyone\'s book-versary, and never once complained about anything. We love you.',
  },
  {
    id: 5, type: 'quote', time: '10:48 AM', icon: Star, iconBg: 'bg-amber-gold',
    tag: 'Highlight',
    title: 'Opening Address — "I just wanted friends who read"',
    body: '"One year ago, I just wanted people to read with me. I didn\'t expect this family." — The room fell silent, then erupted. Our founder, everyone.',
  },
  {
    id: 6, type: 'recommendation', time: '2:40 PM', icon: BookOpen, iconBg: 'bg-ink-900',
    tag: 'Rec Wall',
    title: 'Most Nominated for Year 2: "Demon Copperhead"',
    body: '9 Bookies nominated the same book independently. It\'s going straight onto the Year 2 reading list. Sneha is already 200 pages in.',
  },
  {
    id: 7, type: 'moment', time: '1:05 PM', icon: Star, iconBg: 'bg-sage',
    tag: 'Poll Result',
    title: 'Book of the Year: "The Covenant of Water" 📊',
    body: 'Abraham Verghese\'s masterpiece took 62% of votes. Runner-up: "Tomorrow, and Tomorrow, and Tomorrow" (22%) and "All the Light We Cannot See" (16%).',
  },
  {
    id: 8, type: 'winner', time: '2:35 PM', icon: Trophy, iconBg: 'bg-ink-700',
    tag: 'Fun Award',
    title: 'Most Punny — Deepa Pillai 😄',
    body: 'Deepa accepted the award with three consecutive puns. One made everyone groan. One made everyone laugh. One made everyone reconsider their choices.',
  },
]

const typeColors = {
  winner: 'bg-amber-pale text-amber-gold border-amber-gold/30',
  quote: 'bg-sage/10 text-sage border-sage/30',
  moment: 'bg-ink-900/5 text-ink-700 border-ink-200',
  recommendation: 'bg-cream-200 text-ink-700 border-cream-300',
}

export default function Highlights() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? liveUpdates : liveUpdates.filter(u => u.type === filter)

  return (
    <div>
      <div className="page-header bg-ink-900 relative overflow-hidden">
        <div className="absolute top-4 right-8 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-gold animate-pulse" />
          <span className="font-sans text-xs text-amber-gold uppercase tracking-widest">Live Updates</span>
        </div>
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-amber-gold text-2xl mb-4">✨</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-100 mb-4">Live Highlights</h1>
          <p className="font-body text-cream-300 text-lg">Winners, moments & quotes from the Bookiversary</p>
        </div>
      </div>

      <div className="sticky top-16 z-30 bg-cream-100/95 backdrop-blur-sm border-b border-cream-200 py-3 px-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'All Updates' },
            { id: 'winner', label: '🏆 Winners' },
            { id: 'quote', label: '💬 Quotes' },
            { id: 'moment', label: '✨ Moments' },
            { id: 'recommendation', label: '📚 Recs' },
          ].map(({ id, label }) => (
            <button key={id} onClick={() => setFilter(id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-sans font-medium transition-all duration-200 ${
                filter === id ? 'bg-ink-900 text-cream-100' : 'bg-cream-200 text-ink-700 hover:bg-cream-300'
              }`}>
              {label}
            </button>
          ))}
          <button className="flex-shrink-0 ml-auto p-1.5 rounded-full text-ink-600 hover:bg-cream-200 transition-colors">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      <section className="py-10 px-4 max-w-3xl mx-auto space-y-5">
        {filtered.map((update) => {
          const Icon = update.icon
          return (
            <div key={update.id}
              className={`relative rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-warm ${
                update.highlight ? 'bg-amber-gold border-amber-gold shadow-warm-lg' : 'bg-cream-50 border-cream-200'
              }`}>
              {update.highlight && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-light via-cream-50 to-amber-light" />}
              <div className="p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <div className={`${update.iconBg} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${update.highlight ? 'bg-cream-50/20' : ''}`}>
                    <Icon size={18} className={update.highlight ? 'text-cream-50' : 'text-cream-100'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs font-sans font-semibold px-2.5 py-0.5 rounded-full border ${
                        update.highlight ? 'bg-cream-50/20 text-cream-50 border-cream-50/30' : typeColors[update.type]
                      }`}>{update.tag}</span>
                      <span className={`text-xs font-sans ${update.highlight ? 'text-amber-pale' : 'text-ink-600'}`}>{update.time}</span>
                    </div>
                    <h3 className={`font-display font-semibold text-lg leading-snug mb-2 ${update.highlight ? 'text-cream-50' : 'text-ink-900'}`}>{update.title}</h3>
                    <p className={`font-body text-sm leading-relaxed ${update.highlight ? 'text-amber-pale' : 'text-ink-600'}`}>{update.body}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title">Year 1 in Numbers</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {[
              { value: '3', label: 'Trivia Rounds', icon: '⚡' },
              { value: '8', label: 'Open Mic Readers', icon: '🎤' },
              { value: '10', label: 'Awards Given', icon: '🏆' },
              { value: '40+', label: 'Book Nominations', icon: '📚' },
            ].map(({ value, label, icon }) => (
              <div key={label} className="card text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="font-display font-bold text-3xl text-ink-900">{value}</div>
                <div className="font-sans text-xs text-ink-600 uppercase tracking-wide mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
