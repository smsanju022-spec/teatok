import { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [anon, setAnon] = useState(false);

  const enter = () => {
    const user = {
      name: anon ? "Anonymous 🕶️" : name || "Tea Lover ☕",
      anon,
    };
    localStorage.setItem("teatokUser", JSON.stringify(user));
    setUser(user);
  };

  return (
    <div className="login-page">
      <h1 className="login-title">☕ TeaTok</h1>

      <p className="login-caption">
        Where campus gossip becomes currency 👀
      </p>

      <div className="login-card">
        <input
          className="login-input"
          placeholder="Choose your alias"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="login-checkbox">
          <input
            type="checkbox"
            checked={anon}
            onChange={() => setAnon(!anon)}
          />
          Anonymous Mode 🕶️
        </label>

        <button className="login-btn" onClick={enter}>
          Enter TeaTok ☕🔥
        </button>
      </div>
    </div>
  );
}
