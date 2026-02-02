export default function TeaCard({ tea, teas, setTeas, index }) {
  const expired = Date.now() - tea.time > 86400000;

  const vote = (type) => {
    const updated = [...teas];
    updated[index][type]++;
    setTeas(updated);
  };

  return (
    <div className={`tea-card ${expired && "expired"}`}>
  <div className="tea-header">
    <span className="badge">{tea.type}</span>
    <span className="status">{expired ? "Cold 🧊" : "Fresh 🔥"}</span>
  </div>

  <p className="tea-text">{tea.text}</p>

  <div className="actions">
    <button onClick={() => vote("likes")}>👍 {tea.likes}</button>
    <button onClick={() => vote("dislikes")}>👎 {tea.dislikes}</button>
  </div>
</div>

  );
}
