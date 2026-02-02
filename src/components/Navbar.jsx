export default function Navbar({ user, points, setPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        ☕ <span className="navbar-title">TeaTok</span>
      </div>

      <div className="navbar-center">
        🫖 {points} Tea Points
        <span className="navbar-user">{user.name}</span>
      </div>

      <div className="navbar-right">
        <button onClick={() => setPage("home")}>Feed</button>
        <button onClick={() => setPage("sell")}>Spill Tea</button>
        <button onClick={() => setPage("store")}>Sip Store</button>
      </div>
    </nav>
  );
}

