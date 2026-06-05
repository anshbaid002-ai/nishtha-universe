"use client";

import { useState } from "react";

export default function GTZone() {
  const [prediction, setPrediction] = useState("");

  const predictions = [
    "GT Win 🏆",
    "GT Win Comfortably 💙",
    "GT Win In Last Over 🔥",
    "GT Win But Cause Unnecessary Stress 😅",
    "Shubman Masterclass Loading ✨",
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        🏏 GT Headquarters
      </h2>

      <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
        <h3 className="text-xl font-bold mb-2">
          Official Gujarat Titans Fan Certificate
        </h3>

        <p>
          Loyalty Level: Legendary ⭐⭐⭐⭐⭐
        </p>
      </div>

      <button
        onClick={() =>
          setPrediction(
            predictions[
              Math.floor(Math.random() * predictions.length)
            ]
          )
        }
        className="bg-blue-600 text-white px-4 py-2 rounded-xl"
      >
        Predict Next Match
      </button>

      {prediction && (
        <div className="mt-6 bg-white rounded-3xl shadow-lg p-6">
          {prediction}
        </div>
      )}
    </div>
  );
}