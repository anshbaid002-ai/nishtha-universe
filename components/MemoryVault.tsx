"use client";

import { useState } from "react";

export default function MemoryVault() {
  const [selected, setSelected] = useState("");

  const memories = [
    {
      title: "🚙 Jawai Bandh",
      image: "/images/jawai-bandh.jpeg",
      text: "Dust. Fever. Chaos. Laughter. Still one of the best trips ever and worth every second."
    },
    {
      title: "🎂 Birthday",
      image: "/images/birthday.jpeg",
      text: "Another year older, wiser and still pretending birthday calories don't count."
    },
    {
      title: "👨‍👩‍👧‍👦 Family",
      image: "/images/family.jpeg",
      text: "One frame. A thousand memories. The people who will always be in your corner."
    },
    {
      title: "📸 Selfie",
      image: "/images/selfie.jpeg",
      text: "Peak confidence. Peak chaos. Peak camera skills."
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">📸 Memory Vault</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {memories.map((memory) => (
          <div
            key={memory.title}
            onClick={() => setSelected(memory.text)}
            className="cursor-pointer bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={memory.image}
              alt={memory.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-lg">
                {memory.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="mt-6 bg-white rounded-3xl shadow-lg p-6">
          {selected}
        </div>
      )}
    </div>
  );
}