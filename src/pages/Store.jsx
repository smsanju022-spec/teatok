const items = [
  {
    name: "Sticker",
    cost: 20,
    emoji: "😄",
    desc: "Fun TeaTok stickers",
  },
  {
    name: "Coffee",
    cost: 30,
    emoji: "☕",
    desc: "One hot coffee",
  },
  {
    name: "Notebook",
    cost: 50,
    emoji: "📒",
    desc: "For secret notes",
  },
  {
    name: "Mystery Box",
    cost: 100,
    emoji: "🎁",
    desc: "You never know 👀",
  },
];

export default function Store({ points, setPoints }) {
  return (
    <div className="page">
      <h1 className="store-title">Sip Store 🛒</h1>
      <p className="store-caption">
        Spend your Tea Points on rewards
      </p>

      <div className="store-grid">
        {items.map((item, i) => (
          <div key={i} className="store-card">
            <div className="store-emoji">{item.emoji}</div>

            <h3>{item.name}</h3>
            <p className="store-desc">{item.desc}</p>
            <span className="store-cost">
              🫖 {item.cost} points
            </span>

            <button
              className="store-btn"
              disabled={points < item.cost}
              onClick={() => setPoints(points - item.cost)}
            >
              {points < item.cost ? "Not enough tea 😔" : "Buy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
