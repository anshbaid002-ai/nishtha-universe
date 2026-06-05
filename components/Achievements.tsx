export default function Achievements() {
  const achievements = [
    "🏆 GT Loyalist",
    "📸 Memory Explorer",
    "😂 Diet Survivor",
    "🧩 Riddle Master",
    "❤️ Family Favourite",
    "✨ Universe Explorer",
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        🏆 Achievement Centre
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((a) => (
          <div
            key={a}
            className="bg-white rounded-2xl shadow-lg p-4"
          >
            {a}
          </div>
        ))}
      </div>
    </div>
  );
}