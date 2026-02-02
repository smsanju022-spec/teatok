import { useState } from "react";

export default function SellTea({ teas, setTeas, setPoints }) {
  const [text, setText] = useState("");
  const [type, setType] = useState("Mild");

  const teaPoints = {
    Mild: 5,
    Hot: 10,
    Spicy: 20,
  };

  const submitTea = () => {
    if (!text.trim()) return;

    const newTea = {
      text,
      type,
      likes: 0,
      dislikes: 0,
      time: Date.now(),
    };

    setTeas([newTea, ...teas]);
    setPoints((p) => p + teaPoints[type]);
    setText("");
  };

  return (
    <div className="page">
      <div className="spill-container">
        <h1 className="spill-title">Spill the Tea ☕</h1>
        <p className="spill-caption">
          Certified campus gossip only 👀
        </p>

        <textarea
          className="spill-textarea"
          placeholder="Drop the tea here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="spill-actions">
          <select
            className="spill-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Mild</option>
            <option>Hot</option>
            <option>Spicy</option>
          </select>

          <button className="spill-btn" onClick={submitTea}>
            Drop Tea 🔥
          </button>
        </div>
      </div>
    </div>
  );
}
