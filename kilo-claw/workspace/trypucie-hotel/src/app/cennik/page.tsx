import Link from "next/link";

export default function Cennik() {
  const prices = [
    { service: "Pies (mały)", price: "50-70", unit: "zł/dzień" },
    { service: "Pies (duży)", price: "70-90", unit: "zł/dzień" },
    { service: "Kot", price: "40-50", unit: "zł/dzień" },
    { service: "Inne zwierzęta", price: "od 30", unit: "zł/dzień" },
    { service: "Pobyt miesięczny", price: "od 800", unit: "zł" },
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
          <h1 className="text-5xl font-bold text-gray-900 text-center mb-6">Cennik</h1>
          <p className="text-xl text-gray-600 text-center mb-16">Przejrzyste ceny - wyżywienie w cenie</p>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-5 text-left text-lg font-semibold text-gray-900">Usługa</th>
                  <th className="px-8 py-5 text-right text-lg font-semibold text-gray-900">Cena</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {prices.map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    <td className="px-8 py-5 text-gray-700 text-lg">{item.service}</td>
                    <td className="px-8 py-5 text-right">
                      <span className="text-3xl font-bold text-gray-900">{item.price}</span>
                      <span className="text-gray-500 ml-2">{item.unit}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-6 bg-[#0066cc]/5 rounded-2xl border border-[#0066cc]/20">
            <p className="text-center text-gray-700">
              💡 <strong>Uwaga:</strong> Cena wyżywienia wliczona w cenę pobytu.
              <br />Aktualne ceny mogą się różnić - zadzwoń aby potwierdzić.
            </p>
          </div>

          <div className="mt-8 text-center">
            <a href="tel:606263233" className="inline-block bg-[#0066cc] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#0052a3]">
              📞 Potwierdź cenę: 606 263 233
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}