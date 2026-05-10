const menuItems = [
  { title: 'Espresso', description: 'Rich, bold espresso served as a single or double shot.', price: '$3.50' },
  { title: 'Cappuccino', description: 'Steamed milk, velvety foam, and espresso balanced perfectly.', price: '$4.50' },
  { title: 'Flat White', description: 'Smooth microfoam poured over rich espresso for a creamy finish.', price: '$4.75' },
  { title: 'Bakery Basket', description: 'Fresh croissants, muffins, and pastries baked daily.', price: '$9.00' },
]

const highlights = [
  'Locally roasted coffee beans',
  'Warm, welcoming seating',
  'Freshly baked pastries every morning',
  'Free Wi-Fi and cozy corners',
]

function App() {
  return (
    <div className="min-h-screen bg-surface text-text">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/95 backdrop-blur md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="The Cozy Place logo" className="h-12 w-12 rounded-full object-cover shadow-soft" />
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-muted">The Cozy Place</p>
              <p className="text-sm font-semibold">Coffee & Restaurant</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-text md:flex">
            <a href="#home" className="hover:text-accent">Home</a>
            <a href="#menu" className="hover:text-accent">Menu</a>
            <a href="#gallery" className="hover:text-accent">Gallery</a>
            <a href="#visit" className="hover:text-accent">Visit</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pb-20 pt-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-accent px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                New in town
              </span>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight text-text sm:text-6xl">
                A cozy corner for great coffee restaurant.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted">
                Discover The Cozy Place – your neighborhood coffee shop for handcrafted espresso, fresh baked goods, and a relaxed atmosphere to meet, work, or unwind.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#menu" className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-accentDark">
                  View menu
                </a>
                <a href="#visit" className="inline-flex items-center justify-center rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-accent/10">
                  Plan your visit
                </a>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {highlights.map((highlight) => (
                  <div key={highlight} className="rounded-3xl bg-white/90 px-4 py-5 text-sm shadow-soft">
                    <p>{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative max-w-2xl overflow-hidden rounded-[2rem] shadow-soft">
              <img src="/gallery-1.jpeg" alt="Cozy coffee shop interior" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                <p className="font-semibold">Freshly roasted coffee, every day.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.32em] text-accent">Our menu</p>
              <h2 className="mt-4 text-4xl font-semibold text-text">Seasonal favorites + classic drinks.</h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Crafted from local ingredients and roasted beans, every item is made with care to make your morning or afternoon a little brighter.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {menuItems.map((item) => (
                <article key={item.title} className="rounded-3xl border border-slate-200 bg-surface p-8 shadow-soft">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-semibold text-text">{item.title}</h3>
                    <span className="rounded-full bg-accent/10 px-4 py-1 text-sm font-semibold text-accent">{item.price}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.32em] text-accent">Gallery</p>
              <h2 className="mt-4 text-4xl font-semibold text-text">A warm place to pause and savor.</h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <img src="/gallery-2.jpeg" alt="Coffee cup and pastry" className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
              <img src="/gallery-3.jpeg" alt="Coffee shop seating" className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
              <img src="/gallery-1.jpeg" alt="Barista crafting coffee" className="h-80 w-full rounded-[2rem] object-cover shadow-soft" />
            </div>
          </div>
        </section>

        <section id="visit" className="bg-[#f0e7dd] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-accent">Visit us</p>
              <h2 className="mt-4 text-4xl font-semibold text-text">Your neighborhood coffee shop.</h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted">
                Pop in for a morning espresso, a work-friendly table, or a relaxed afternoon with a pastry and latte. Our doors are open daily with warm hospitality.
              </p>
              <div className="mt-8 space-y-4 text-sm text-text">
                <div className="flex items-center gap-3">📍<span>123 Cozy Lane, Downtown</span></div>
                <div className="flex items-center gap-3">⏰<span>Open daily 7am – 9pm</span></div>
                <div className="flex items-center gap-3">📞<a href="tel:+1234567890" className="font-semibold text-accent hover:text-accentDark">+1 (234) 567-890</a></div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
              <h3 className="text-2xl font-semibold text-text">Plan your next visit</h3>
              <p className="mt-4 text-base leading-7 text-muted">Reserve a table or ask about our seasonal pastry selection — we love welcoming first-time visitors and regulars alike.</p>
              <a href="mailto:hello@thecozyplace.com" className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-accentDark">
                Send us a message
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
