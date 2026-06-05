export default function Timeline() {
  const events = [
    "🚙 Jawai Bandh Adventure",
    "🎂 Birthday Celebrations",
    "📸 Family Memories",
    "🏏 GT Fan Era",
    "✨ Future Adventures"
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">📅 Timeline</h2>

      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event}
            className="bg-white p-5 rounded-3xl shadow-lg"
          >
            {event}
          </div>
        ))}
      </div>
    </div>
  );
}