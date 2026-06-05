"use client";

import { useState } from "react";

export default function RiddleHunt() {
  const [answer, setAnswer] = useState(false);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        🧩 Riddle Hunt
      </h2>

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h3 className="text-xl font-bold mb-4">
          Riddle #1
        </h3>

        <p className="mb-4">
          I begin every Monday and disappear by Friday.
          What am I?
        </p>

        <button
          onClick={() => setAnswer(true)}
          className="bg-black text-white px-4 py-2 rounded-xl"
        >
          Reveal Answer
        </button>

        {answer && (
          <div className="mt-4">
            Diet 😆
            <br />
            Badge Unlocked ⭐
          </div>
        )}

      </div>
    </div>
  );
}