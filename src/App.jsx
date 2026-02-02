import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import SellTea from "./pages/SellTea";
import Store from "./pages/Store";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("teatokUser"))
  );
  const [page, setPage] = useState("home");
  const [points, setPoints] = useState(
    Number(localStorage.getItem("points")) || 0
  );
  const [teas, setTeas] = useState(
  JSON.parse(localStorage.getItem("teas")) || [
    {
      text: "Bro skipped class but marked present 💀",
      type: "Hot",
      likes: 12,
      dislikes: 2,
      time: Date.now(),
    },
    {
      text: "Canteen chai price going up next week 👀",
      type: "Spicy",
      likes: 20,
      dislikes: 1,
      time: Date.now(),
    },
    {
      text: "That lab intern is actually chill no cap",
      type: "Mild",
      likes: 8,
      dislikes: 0,
      time: Date.now(),
    },
  ]
);
  useEffect(() => {
    localStorage.setItem("points", points);
    localStorage.setItem("teas", JSON.stringify(teas));
  }, [points, teas]);

  if (!user) return <Login setUser={setUser} />;

  return (
    <>
      <Navbar user={user} points={points} setPage={setPage} />
      {page === "home" && <Home teas={teas} setTeas={setTeas} />}
      {page === "sell" && (
        <SellTea teas={teas} setTeas={setTeas} setPoints={setPoints} />
      )}
      {page === "store" && <Store points={points} setPoints={setPoints} />}
    </>
  );
}
