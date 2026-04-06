"use client";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <main>
      {/* ── Navigation ── */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20 relative">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img src="/images/icon-animals.png" alt="Trypucie Hotel" className="h-10 w-auto" />
            </Link>

            {/* Center title - desktop */}
            <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
              <span className="text-lg font-bold text-[#16462c] tracking-tight" style={{fontFamily: 'Playfair Display, serif'}}>
                HOTEL
              </span>
              <span className="text-sm text-gray-500 font-light">dla psów i kotów</span>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {[
                { label: "O nas", href: "#o-nas" },
                { label: "Oferta", href: "#oferta" },
                { label: "Galeria", href: "#galeria" },
                { label: "Cennik", href: "#cennik" },
                { label: "Kontakt", href: "#kontakt" },
              ].map((item) => (
                <a key={item.label} href={item.href}
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#16462c] rounded-lg hover:bg-gray-50 transition">
                  {item.label}
                </a>
              ))}
              <div className="w-px h-6 bg-gray-200 mx-2" />
              <a href="tel:606263233" className="text-sm font-bold text-[#16462c]">📞 606 263 233</a>
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenu
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenu && (
            <div className="md:hidden pb-4 border-t border-gray-100 pt-4">
              {["O nas", "Oferta", "Galeria", "Cennik", "Kontakt"].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setMobileMenu(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg font-medium">
                  {item}
                </a>
              ))}
              <a href="tel:606263233" className="block px-4 py-3 text-[#16462c] font-bold mt-2">
                📞 606 263 233
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img src="/images/hotel-aerial.jpg" alt="Trypucie Hotel z lotu ptaka"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#16462c]/85 via-[#16462c]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-white/70 mb-6">
              Trypucie koło Białegostoku · od 2012
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] mb-8">
              Drugi dom<br/>dla Twojego<br/>pupila
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-lg">
              Profesjonalna opieka dla psów, kotów i innych zwierząt domowych. 
              Komfortowe pokoje, wybiegi i indywidualne podejście do każdego gościa.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:606263233" className="inline-flex items-center bg-white text-[#16462c] px-7 py-3.5 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg">
                📞 Zadzwoń: 606 263 233
              </a>
              <a href="#oferta" className="inline-flex items-center border-2 border-white/40 text-white px-7 py-3.5 rounded-lg font-medium hover:bg-white/10 transition">
                Poznaj ofertę →
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── O nas ── */}
      <section id="o-nas" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">O nas</p>
              <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6">Miejsce, któremu<br/>możesz zaufać</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Od 2012 roku prowadzimy hotel dla zwierząt w Trypuciach koło Białegostoku.
                Każde zwierzę traktujemy indywidualnie, zapewniając mu komfort, bezpieczeństwo
                i mnóstwo miłości.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "12+", label: "Lat doświadczenia" },
                  { num: "5", label: "Pokoi dla kotów" },
                  { num: "24/7", label: "Opieka non-stop" },
                  { num: "100%", label: "Zadowolonych gości" },
                ].map((stat, i) => (
                  <div key={i} className="p-5 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="text-2xl font-bold text-[#16462c]">{stat.num}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img src="/images/pies-spacer.jpg" alt="Pies na spacerze" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src="/images/psi-pokoik.jpg" alt="Pokoik" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-3 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img src="/images/kot-1.jpg" alt="Kot" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img src="/images/pies-fredzia.jpg" alt="Pies" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Oferta ── */}
      <section id="oferta" className="py-24 lg:py-32 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">Oferta</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">Co oferujemy</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-4 font-light">
              Wszystko czego potrzebuje Twój pupil podczas Twojej nieobecności
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Pokoje dla psów", desc: "Przestronne pomieszczenia z indywidualnym wybiegiem. Codzienne spacery, zabawy i pielęgnacja.", img: "/images/pies-2.jpg" },
              { title: "Pokoje dla kotów", desc: "Luksusowe pokoje z drapakami, półkami i zabawkami. Przeszklone drzwi — żadnych klatek.", img: "/images/kot-1.jpg" },
              { title: "Inne zwierzęta", desc: "Przyjmujemy również inne zwierzęta domowe. Skontaktuj się, omówimy szczegóły.", img: "/images/pies-bialy.jpg" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{fontFamily: 'Inter, sans-serif'}}>{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-100">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900" style={{fontFamily: 'Inter, sans-serif'}}>🍽️ Wyżywienie w cenie pobytu</h3>
              <p className="text-gray-500 mt-2">Wysokiej jakości karma dostosowana do potrzeb każdego zwierzęcia.</p>
            </div>
            <a href="tel:606263233" className="inline-flex items-center bg-[#16462c] text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-[#1a5a34] transition shrink-0">
              Dowiedz się więcej
            </a>
          </div>
        </div>
      </section>

      {/* ── Galeria ── */}
      <section id="galeria" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">Galeria</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">Nasi podopieczni</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { src: "/images/index-1.jpg", span: "col-span-2 row-span-2" },
              { src: "/images/kot-1.jpg", span: "" },
              { src: "/images/psi-pokoik.jpg", span: "" },
              { src: "/images/pies-fredzia.jpg", span: "" },
              { src: "/images/pies-dobrze.jpg", span: "" },
              { src: "/images/index-2.jpg", span: "col-span-2" },
              { src: "/images/index-3.jpg", span: "col-span-2" },
            ].map((img, i) => (
              <div key={i} className={`${img.span} aspect-square rounded-xl overflow-hidden group cursor-pointer`}>
                <img src={img.src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/galeria" className="inline-flex items-center border-2 border-[#16462c] text-[#16462c] px-7 py-3.5 rounded-lg font-semibold hover:bg-[#16462c] hover:text-white transition">
              Więcej zdjęć
            </Link>
          </div>
        </div>
      </section>

      {/* ── Cennik ── */}
      <section id="cennik" className="py-24 lg:py-32 bg-[#faf8f5]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">Cennik</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">Przejrzyste ceny</h2>
            <p className="text-lg text-gray-500 mt-4 font-light">Wyżywienie wliczone w cenę pobytu</p>
          </div>

          <div className="space-y-3">
            {[
              { name: "Pies — mały", price: "50–70 zł", unit: "za dobę" },
              { name: "Pies — duży", price: "70–90 zł", unit: "za dobę" },
              { name: "Kot", price: "40–50 zł", unit: "za dobę" },
              { name: "Inne zwierzęta", price: "od 30 zł", unit: "za dobę" },
              { name: "Pobyt miesięczny", price: "od 800 zł", unit: "" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-white rounded-xl px-8 py-6 hover:shadow-sm transition border border-gray-100">
                <span className="text-gray-700 font-medium">{item.name}</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                  {item.unit && <span className="text-sm text-gray-400 ml-2">{item.unit}</span>}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-8">
            Ceny orientacyjne. Zadzwoń, aby potwierdzić aktualną stawkę.
          </p>
        </div>
      </section>

      {/* ── Kontakt + Mapa ── */}
      <section id="kontakt" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">Kontakt</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">Znajdź nas</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mapa */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-[4/3] lg:aspect-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2377.5!2d23.15!3d53.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ffb4d8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sTrypucie!5e0!3m2!1spl!2spl!4v1234567890"
                width="100%"
                height="100%"
                style={{border: 0, minHeight: '400px'}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Dane kontaktowe */}
            <div className="space-y-6">
              <div className="bg-[#16462c] rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-semibold mb-2" style={{fontFamily: 'Inter, sans-serif'}}>Zadzwoń do nas</h3>
                <a href="tel:606263233" className="text-3xl font-bold block mt-2">606 263 233</a>
                <p className="text-white/70 mt-2">Codziennie 8:00 – 20:00</p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-lg">📍</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Adres</p>
                      <p className="text-gray-500">Trypucie koło Białegostoku, Podlaskie</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-lg">✉️</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a href="mailto:hotel_dla_psow@interia.pl" className="text-[#16462c]">hotel_dla_psow@interia.pl</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-lg">📘</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Facebook</p>
                      <a href="http://www.facebook.com/HotelDlaPsowIKotowWTrypuciach" target="_blank" rel="noopener" className="text-[#16462c] hover:underline">
                        HotelDlaPsowIKotowWTrypuciach
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/kontakt" className="inline-flex items-center bg-[#16462c] text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-[#1a5a34] transition w-full justify-center">
                Formularz kontaktowy →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-16 bg-[#16462c] text-white/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/images/icon-animals.png" alt="" className="h-10 w-auto brightness-0 invert" />
                <span className="text-white font-bold text-lg">Trypucie Hotel</span>
              </div>
              <p className="text-sm leading-relaxed text-white/60">
                Komfortowy hotel dla zwierząt domowych w Trypuciach koło Białegostoku. 
                Profesjonalna opieka od 2012 roku.
              </p>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Kontakt</h4>
              <div className="space-y-2 text-sm">
                <p>Trypucie koło Białegostoku</p>
                <p><a href="tel:606263233" className="text-white hover:text-white/60 transition">606 263 233</a></p>
                <p><a href="mailto:hotel_dla_psow@interia.pl" className="hover:text-white transition">hotel_dla_psow@interia.pl</a></p>
              </div>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Nawigacja</h4>
              <div className="space-y-2 text-sm">
                {["O nas", "Oferta", "Galeria", "Cennik", "Kontakt"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="block hover:text-white transition">{item}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-xs text-white/40">
            © 2026 Trypucie Hotel dla zwierząt. Wszelkie prawa zastrzeżone.
          </div>
        </div>
      </footer>
    </main>
  );
}
