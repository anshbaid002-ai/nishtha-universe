"use client";

import { useState } from "react";

export default function FunZone() {
  const [result, setResult] = useState("");

  const nishthaMeter = [
    "95% Emotional Intelligence ❤️ | 5% Planning Revenge 😆",
    "90% Family Favourite | 10% Denying It",
    "80% Sweet | 20% Stubborn 😆",
    "70% GT Fan | 30% Cricket Analyst"
  ];

  const approvals = [
    "Approval Pending ⏳",
    "Family Committee Reviewing 🤔",
    "We'll Adjust 😆",
    "Still Under Discussion 😂"
  ];

  const gtPredictions = [
    "GT Win 🏆",
    "GT Comfortable Win 💙",
    "GT Win In Last Over 🔥",
    "GT Win But Stressfully 😅"
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">🎮 Fun Zone</h2>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={() =>
            setResult(
              nishthaMeter[
                Math.floor(Math.random() * nishthaMeter.length)
              ]
            )
          }
          className="bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          Analyze Nishtha
        </button>

        <button
          onClick={() =>
            setResult(
              approvals[
                Math.floor(Math.random() * approvals.length)
              ]
            )
          }
          className="bg-purple-500 text-white px-4 py-2 rounded-xl"
        >
          Abhishek Approval Check
        </button>

        <button
          onClick={() =>
            setResult(
              gtPredictions[
                Math.floor(Math.random() * gtPredictions.length)
              ]
            )
          }
          className="bg-green-500 text-white px-4 py-2 rounded-xl"
        >
          GT Predictor
        </button>

        <button
          onClick={() =>
            setResult(
              "Diet lasted 7 minutes. New personal best. 😆"
            )
          }
          className="bg-orange-500 text-white px-4 py-2 rounded-xl"
        >
          Diet Simulator
        </button>
<button
  onClick={() =>
    setResult(
      "❤️ Nishtha Meter Result: 95% Awesome | 5% More Awesome"
    )
  }
  className="bg-pink-500 text-white px-4 py-2 rounded-xl"
>
  Nishtha Meter
</button>
      </div>

      {result && (
        <div className="mt-6 bg-white rounded-3xl shadow-lg p-6 text-lg">
          {result}
        </div>
      )}
    </div>
  );
}