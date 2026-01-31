"use client";
import { useState } from "react";

// 1. Define the shape of your data
interface ResultData {
  caption: string;
  imageUrl: string;
}

export default function Home() {
  const [product, setProduct] = useState("");
  const [vibe, setVibe] = useState("");
  const [loading, setLoading] = useState(false);
  
  // 2. Use the interface here instead of <any>
  const [result, setResult] = useState<ResultData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ prompt: product, vibe }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            BrandBlitz
          </h1>
          <p className="text-gray-400 mt-2">Free AI Marketing Generator</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800 space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-400">Product Name</label>
            <input
              type="text"
              placeholder="e.g. Cyberpunk Coffee"
              className="w-full mt-2 p-3 bg-gray-800 rounded-lg border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none transition"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-400">Vibe</label>
            <select
              className="w-full mt-2 p-3 bg-gray-800 rounded-lg border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none transition"
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              required
            >
              <option value="" disabled>Select a Vibe</option>
              <option value="Neon, futuristic, cyber">Cyberpunk</option>
              <option value="Soft, pastel, dreamy">Dreamy Pastel</option>
              <option value="Dark, bold, luxury">Midnight Luxury</option>
              <option value="Fresh, organic, nature">Nature</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 font-bold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Designing..." : "Generate Asset"}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 animate-fade-in">
            <img 
              src={result.imageUrl} 
              alt="Generated" 
              className="w-full h-80 object-cover" 
            />
            <div className="p-6">
              {/* 3. Fixed the unescaped quote error here */}
              <p className="text-gray-300 italic">&quot;{result.caption}&quot;</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}