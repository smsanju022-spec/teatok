import TeaCard from "../components/TeaCard";

export default function Home({ teas, setTeas }) {
  return (
    <div className="page">
      {/* HERO SECTION */}
      <div className="hero">
        <h1>☕ TeaTok</h1>
       <p className="hero-caption">Spill tea. Earn points. Buy stuff.</p>
      </div>

      {/* FEED HEADER */}
      <div className="feed-header">
        <h2 className="feed-title">TeaTok Feed 🔥</h2>
      </div>

      {/* TEA FEED */}
      {teas.map((tea, i) => (
        <TeaCard
          key={i}
          tea={tea}
          teas={teas}
          setTeas={setTeas}
          index={i}
        />
      ))}
    </div>
  );
}
