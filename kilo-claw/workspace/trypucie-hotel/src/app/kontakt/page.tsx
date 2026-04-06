"use client";
import { useState } from "react";
import Link from "next/link";

export default function Kontakt() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <main className="min-h-screen bg-white">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2">
              <img src="/images/icon-animals.png" alt="Trypucie Hotel" className="h-10 w-auto" />
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {["O nas", "Oferta", "Galeria", "Cennik", "Kontakt"].map((item) => (
                <Link key={item} href={item === "Kontakt" ? "/kontakt" : `/#${item.toLowerCase().replace(" ", "-")}`}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                    item === "Kontakt" ? "text-[#16462c] bg-[#16462c]/5" : "text-gray-600 hover:text-[#16462c] hover:bg-gray-50"
                  }`}>{item}</Link>
              ))}
              <div className="w-px h-6 bg-gray-200 mx-3" />
              <a href="tel:606263233" className="text-sm font-bold text-[#16462c]">📞 606 263 233</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-28 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-[#16462c] mb-4">Kontakt</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">Napisz do nas</h1>
            <p className="text-lg text-gray-500 mt-4 font-light max-w-xl mx-auto">
              Masz pytania? Wypełnij formularz lub zadzwoń — odpowiemy najszybciej jak to możliwe.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Imię i nazwisko *</label>
                    <input type="text" required className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16462c]/20 focus:border-[#16462c] transition" placeholder="Jan Kowalski" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefon *</label>
                    <input type="tel" required className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16462c]/20 focus:border-[#16462c] transition" placeholder="606 123 456" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16462c]/20 focus:border-[#16462c] transition" placeholder="jan@example.pl" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Wiadomość *</label>
                  <textarea rows={6} required className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16462c]/20 focus:border-[#16462c] transition resize-none" placeholder="W czym możemy pomóc? Napisz o swoim pupilu..." value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
                </div>
                <button type="submit" className={`w-full py-4 rounded-xl font-semibold text-lg transition ${sent ? "bg-green-600 text-white" : "bg-[#16462c] text-white hover:bg-[#1a5a34] shadow-sm hover:shadow-md"}`}>
                  {sent ? "✓ Wysłano!" : "Wyślij wiadomość"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#16462c] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-semibold mb-1" style={{fontFamily: 'Inter, sans-serif'}}>Zadzwoń</h3>
                <a href="tel:606263233" className="text-3xl font-bold block mt-2">606 263 233</a>
                <p className="text-white/60 mt-2 text-sm">Codziennie 8:00 – 20:00</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">📍</div>
                  <div><p className="font-semibold text-gray-900 text-sm">Adres</p><p className="text-gray-500 text-sm">Trypucie koło Białegostoku</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">✉️</div>
                  <div><p className="font-semibold text-gray-900 text-sm">Email</p><a href="mailto:hotel_dla_psow@interia.pl" className="text-[#16462c] text-sm">hotel_dla_psow@interia.pl</a></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#16462c]/10 rounded-lg flex items-center justify-center shrink-0">📘</div>
                  <div><p className="font-semibold text-gray-900 text-sm">Facebook</p><a href="http://www.facebook.com/HotelDlaPsowIKotowWTrypuciach" target="_blank" className="text-[#16462c] text-sm hover:underline">Odwiedź profil →</a></div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-gray-100 aspect-[4/3]">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2377.5!2d23.15!3d53.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ffb4d8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2sTrypucie!5e0!3m2!1spl!2spl!4v1234567890" width="100%" height="100%" style={{border: 0}} allowFullScreen loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="py-12 bg-[#16462c] text-white/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img src="/images/icon-animals.png" alt="" className="h-8 w-auto brightness-0 invert" />
            <span className="text-white font-semibold">Trypucie Hotel</span>
          </div>
          <p className="text-sm">Trypucie koło Białegostoku | tel. 606 263 233</p>
          <p className="text-xs text-white/40 mt-4">© 2026 Trypucie Hotel dla zwierząt</p>
        </div>
      </footer>
    </main>
  );
}
