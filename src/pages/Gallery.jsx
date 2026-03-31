import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

const photos = [
  { id: 1, url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80', caption: 'First Meeting · March 2024', span: 'col-span-2 row-span-2' },
  { id: 2, url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80', caption: 'Monthly Discussion · April 2024' },
  { id: 3, url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&q=80', caption: 'Book Swap Night · June 2024' },
  { id: 4, url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80', caption: 'Reading in the Park · Aug 2024' },
  { id: 5, url: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=600&q=80', caption: 'Chai & Books Session · Sep 2024' },
  { id: 6, url: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=600&q=80', caption: 'Genre Deep-Dive · Oct 2024', span: 'col-span-2' },
  { id: 7, url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80', caption: 'December Discussion · 2024' },
  { id: 8, url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&q=80', caption: 'New Year Reading Plans · Jan 2025' },
  { id: 9, url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80', caption: 'Bookiversary Prep · Feb 2025' },
  { id: 10, url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80', caption: 'The Founding Group · March 2024', span: 'row-span-2' },
  { id: 11, url: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=600&q=80', caption: 'Poetry Evening · Nov 2024' },
  { id: 12, url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80', caption: 'Weekend Reads · Jan 2025' },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <div className="page-header bg-cream-200/40">
        <div className="max-w-3xl mx-auto px-4">
          <div className="ornament mb-4">✦</div>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Gallery</h1>
          <p className="section-subtitle">One year of memories from Warangal Bookies</p>
        </div>
      </div>

      <section className="py-12 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-3">
          {photos.map((photo) => (
            <div key={photo.id} onClick={() => setSelected(photo)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${photo.span || ''}`}>
              <img src={photo.url} alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/50 transition-all duration-300 flex flex-col items-center justify-center">
                <ZoomIn size={28} className="text-cream-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2" />
                <p className="text-cream-100 text-xs font-sans text-center px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 bg-ink-900/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelected(null)}>
          <button className="absolute top-5 right-5 w-10 h-10 bg-cream-50/10 hover:bg-cream-50/20 rounded-full flex items-center justify-center text-cream-100 transition-colors"
            onClick={() => setSelected(null)}>
            <X size={20} />
          </button>
          <div className="max-h-[85vh] flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <img src={selected.url.replace('w=600', 'w=1200')} alt={selected.caption}
              className="max-h-[75vh] w-auto rounded-2xl shadow-warm-xl object-contain" />
            <p className="font-body italic text-cream-300 text-sm text-center">{selected.caption}</p>
          </div>
        </div>
      )}

      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: '100+', label: 'Photos from Year 1' },
              { value: '12', label: 'Months of Memories' },
              { value: '50+', label: 'Smiling Bookies' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-display font-bold text-4xl text-ink-900 mb-1">{value}</div>
                <div className="font-sans text-xs text-ink-600 uppercase tracking-widest">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
