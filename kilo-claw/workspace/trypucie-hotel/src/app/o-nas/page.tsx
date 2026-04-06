import Link from "next/link";

export default function ONas() {
  const images = [
    "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/fot0007_psy__SW1iaXJlaw-150x150.jpg",
    "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/Psi-pokoik-150x150.jpg",
    "https://www.trypuciehotel.pl/wp-content/uploads/2015/01/1-150x150.jpg",
    "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/Widok-na-hotel-i-wybiegi-z-góry.-150x150.jpg",
  ];

  return (
    <main className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-gray-900">Trypucie Hotel</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/#o-nas" className="text-gray-600 hover:text-gray-900">O nas</Link>
            <Link href="/#galeria" className="text-gray-600 hover:text-gray-900">Galeria</Link>
            <Link href="/#cennik" className="text-gray-600 hover:text-gray-900">Cennik</Link>
            <Link href="/kontakt" className="bg-[#0066cc] text-white px-5 py-2.5 rounded-lg font-semibold">Kontakt</Link>
          </nav>
        </div>
      </header>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 text-center mb-16">O nas</h1>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {images.map((src, i) => (
              <div key={i} className="aspect-video bg-gray-100 rounded-2xl overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="prose max-w-none space-y-8">
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hotel dla psów</h2>
              <p className="text-gray-600 text-lg">
                Oferujemy przestronne pokoje z wybiegiem. Każdy pupil ma zapewnioną indywidualną opiekę, 
                zabawy i spacery. Regularnie karmimy i dbamy o czystość. Nasze pokoje są wyposażone 
                w everything needed for a comfortable stay.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Luksus dla kotów</h2>
              <p className="text-gray-600 text-lg">
                Od 2012 roku mamy luksusowe pomieszczenia dla kotów. Każdy koci gość ma oddzielny pokoik 
                wyposażony w drapaki, półeczki, zabawki, drzewko, poduszki, miseczki i kuwetę. 
                Drzwi w tych pokojach są prawie całkowicie przeszklone - koty nie najlepiej znoszą zamknięcie za kratami. 
                Mamy 5 takich pokojów.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Wyżywienie w cenie</h2>
              <p className="text-gray-600 text-lg">
                Cena wyżywienia jest wliczona w cenę pobytu. Zapewniamy wysokiej jakości karmę 
                dostosowaną do potrzeb każdego zwierzęcia.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a href="tel:606263233" className="inline-block bg-[#0066cc] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#0052a3]">
              📞 Zadzwoń: 606 263 233
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}