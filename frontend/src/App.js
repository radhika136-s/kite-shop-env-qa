import { useState } from "react";
import "@/App.css";

const KITES = [
  { id: "red", name: "Red Kite", price: "$10" },
  { id: "blue", name: "Blue Kite", price: "$12" },
  { id: "rainbow", name: "Rainbow Kite", price: "$15" },
];

function App() {
  const [thanked, setThanked] = useState(false);

  return (
    <>
    <div className="kite-corner-banner" data-testid="kite-corner-banner">
      <span aria-hidden="true">🪁</span> Kite Corner – handpicked kites for you
    </div>
    <main className="shop">
      <h1 data-testid="heading">Kite Shop</h1>
      <div className="kites">
        {KITES.map((k) => (
          <div key={k.id} className={`kite-card accent-${k.id}`} data-testid={`kite-card-${k.id}`}>
            <h2>{k.name}</h2>
            <p className="price">{k.price}</p>
            <button type="button" data-testid={`buy-button-${k.id}`} onClick={() => setThanked(true)}>
              Buy
            </button>
          </div>
        ))}
      </div>
      {thanked && (
        <p className="thanks" data-testid="thanks-message">Thanks! Your kite is on the way.</p>
      )}
    </main>
    </>
  );
}

export default App;
