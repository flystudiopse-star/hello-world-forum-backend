"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";

interface ImageItem {
  id: string;
  url: string;
  category: "psy" | "koty" | "inne";
}

export default function Admin() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [category, setCategory] = useState<"psy" | "koty" | "inne">("psy");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    // Load from localStorage (initial data source)
    const saved = localStorage.getItem("trypucie-gallery");
    if (saved) {
      setImages(JSON.parse(saved));
    } else {
      // Default images
      setImages([
        { id: "1", url: "/uploads/default1.jpg", category: "psy" },
        { id: "2", url: "/uploads/default2.jpg", category: "koty" },
      ]);
    }
  }, []);

  const saveImages = (newImages: ImageItem[]) => {
    setImages(newImages);
    localStorage.setItem("trypucie-gallery", JSON.stringify(newImages));
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    const newImages: ImageItem[] = [];

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        
        if (data.success) {
          newImages.push({
            id: Date.now().toString() + Math.random(),
            url: data.url,
            category,
          });
        }
      } catch (err) {
        console.error("Upload failed:", err);
      }
    }

    if (newImages.length > 0) {
      saveImages([...images, ...newImages]);
    }

    setUploading(false);
  };

  const deleteImage = (id: string) => {
    saveImages(images.filter((img) => img.id !== id));
  };

  const filteredImages = images.filter((img) => img.category === category);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-bold text-primary text-center mb-8">
            Panel Admina ⚙️
          </h1>

          {/* Upload */}
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h2 className="text-2xl font-bold mb-4">Dodaj zdjęcia</h2>
            
            <div className="flex gap-4 mb-4">
              {(["psy", "koty", "inne"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded ${
                    category === cat
                      ? "bg-primary text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {cat === "psy" ? "🐕 Psy" : cat === "koty" ? "🐱 Koty" : "🦎 Inne"}
                </button>
              ))}
            </div>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              disabled={uploading}
              className="block w-full p-2 border rounded"
            />
            {uploading && <p className="mt-2 text-primary">Uploading...</p>}
          </div>

          {/* Gallery */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">
              Galeria: {category === "psy" ? "🐕" : category === "koty" ? "🐱" : "🦎"}
            </h2>

            {filteredImages.length === 0 ? (
              <p className="text-gray-500">Brak zdjęć w tej kategorii</p>
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                {filteredImages.map((img) => (
                  <div key={img.id} className="relative group">
                    <div className="aspect-square bg-gray-200 rounded flex items-center justify-center overflow-hidden">
                      {img.url.includes("uploads") ? (
                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-4xl">
                          {img.category === "psy" ? "🐕" : img.category === "koty" ? "🐱" : "🦎"}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => deleteImage(img.id)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Export */}
          <div className="mt-8 p-4 bg-gray-100 rounded">
            <button
              onClick={() => {
                const data = localStorage.getItem("trypucie-gallery");
                if (data) {
                  const blob = new Blob([data], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "gallery.json";
                  a.click();
                }
              }}
              className="text-primary hover:underline"
            >
              📥 Exportuj dane galerii (JSON)
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
