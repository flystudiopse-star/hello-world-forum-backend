import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-primary/80 to-secondary/80">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920')] bg-cover bg-center opacity-40" />
      
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">
          Hotel dla zwierząt
        </h1>
        <p className="text-xl md:text-2xl font-body mb-2">
          Koło Białegostoku
        </p>
        <p className="text-lg md:text-xl font-body mb-8 opacity-90">
          Komfortowy pobyt dla Twoich pupili
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link 
            href="/kontakt" 
            className="bg-accent text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-400 transition"
          >
            📞 Zadzwoń: 606 263 233
          </Link>
          <Link 
            href="/galeria" 
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition"
          >
            Zobacz galerię 🐕
          </Link>
        </div>
      </div>
    </section>
  );
}
