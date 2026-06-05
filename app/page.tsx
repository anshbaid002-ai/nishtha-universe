"use client";

import { useState } from "react";
import Dashboard from "../components/Dashboard";

export default function Home() {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return (
      <main className="min-h-screen relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/jawai-bandh.jpeg')",
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-white text-center px-6">
          <h1 className="text-6xl font-bold mb-4">
            Nishtha Universe ✨
          </h1>

          <p className="max-w-xl text-lg mb-8">
            A collection of memories, family love,
            Gujarat Titans propaganda, inside jokes
            and one very suspicious diet.
          </p>

          <button
            onClick={() => setEntered(true)}
            className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            Enter Universe
          </button>
        </div>
      </main>
    );
  }

  return <Dashboard />;
}