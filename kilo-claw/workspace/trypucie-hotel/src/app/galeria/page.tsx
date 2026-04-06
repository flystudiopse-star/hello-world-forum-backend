"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface ImageItem {
  id: string;
  url: string;
  category: "psy" | "koty" | "inne" | "hotel";
}

export default function Galeria() {
  const [filter, setFilter] = useState<"psy" | "koty" | "inne" | "hotel">("psy");
  const [images, setImages] = useState<ImageItem[]>([]);

  // Domyślne zdjęcia ze starej strony
  const defaultImages: ImageItem[] = [
    { id: "1", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/fot0007_psy__SW1iaXJlaw-150x150.jpg", category: "psy" },
    { id: "2", url: "https://www.trypuciehotel.pl/wp-content/uploads/2015/01/2-150x150.jpg", category: "psy" },
    { id: "3", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/fot0005_psy__RnJlZHppbw-150x150.jpg", category: "psy" },
    { id: "4", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/fot0004_psy__TyB0YWsgbWkgZG9icnplOik-150x150.jpg", category: "psy" },
    { id: "5", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/Małybiały-słodziak-150x150.jpg", category: "psy" },
    { id: "6", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/fot0003_psy__Q2llcnBsaXd5IEZpbGlwZWsgcG9kY3phcyBjemVzYW5pYQ-150x150.jpg", category: "psy" },
    { id: "7", url: "https://www.trypuciehotel.pl/wp-content/uploads/2015/01/1-150x150.jpg", category: "koty" },
    { id: "8", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/Psi-pokoik-150x150.jpg", category: "hotel" },
    { id: "9", url: "https://www.trypuciehotel.pl/wp-content/uploads/2013/12/Widok-na-hotel-i-wybiegi-z-góry.-150x150.jpg", category: "hotel" },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("trypucie-gallery");
    if (saved) {
      setImages(JSON.parse(saved));
    } else {
      setImages(defaultImages);
    }
  }, []);

  const filteredImages = images.filter((img) => img.category === filter);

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
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 text-center mb-8">Galeria</h1>
          
          <div className="flex justify-center gap-4 mb-12">
            {[
              { key: "psy" as const, label: "🐕 Psy", count: images.filter(i => i.category === "psy").length },
              { key: "koty" as const, label: "🐱 Koty", count: images.filter(i => i.category === "koty").length },
              { key: "hotel" as const, label: "🏠 Hotel", count: images.filter(i => i.category === "hotel").length },
              { key: "inne" as const, label: "🦎 Inne", count: images.filter(i => i.category === "inne").length },
            ].map((item) => (
              <button 
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={`px-6 py-3 rounded-xl font-semibold transition ${
                  filter === item.key 
                    ? "bg-[#0066cc] text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredImages.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                <p className="text-xl">Brak zdjęć w tej kategorii</p>
              </div>
            ) : (
              filteredImages.map((img) => (
                <div 
                  key={img.id} 
                  className="aspect-square bg-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition"
                >
                  <img 
                    src={img.url} 
                    alt="" 
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "https://placehold.co/400x400/e2e8f0/94a3b8?text=Zdjęcie";
                    }}
                  />
                </div>
              ))
            )}
          </div>

          <div className="text-center mt-12">
            <Link href="/admin" className="text-gray-400 hover:text-gray-600">
              ↩️ Wróć do strony głównej
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}