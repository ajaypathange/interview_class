import React, { useState } from "react";

function App() {
  const [initial, setInitial] = useState("");
  const [boxes, setBoxes] = useState({ A: 0, B: 0, C: 0, D: 0 });

  // Initialize boxes
  const handleSetInitial = () => {
    const n = parseInt(initial);
    if (!isNaN(n) && n > 0) {
      setBoxes({ A: n, B: n * 2, C: n * 4, D: n * 8 });
    } else {
      alert("Enter a valid positive number!");
    }
  };

  // Choice 1: Double all balls
  const choice1 = () => {
    setBoxes((prev) => ({
      A: prev.A * 2,
      B: prev.B * 2,
      C: prev.C * 2,
      D: prev.D * 2,
    }));
  };

  // Choice 2: Empty consecutive boxes into last box
  const choice2 = () => {
    setBoxes((prev) => ({
      A: 0,
      B: 0,
      C: 0,
      D: prev.A + prev.B + prev.C + prev.D,
    }));
  };

  // Choice 3: Odd → Even (A→B, C→D)
  const choice3 = () => {
    setBoxes((prev) => ({
      A: 0,
      B: prev.B + prev.A,
      C: 0,
      D: prev.D + prev.C,
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
      <h1>Ball Box Game</h1>

      <input
        type="number"
        value={initial}
        onChange={(e) => setInitial(e.target.value)}
        placeholder="Enter initial value"
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={handleSetInitial} style={{ padding: "8px 12px" }}>
        Set Initial
      </button>

      <div style={{ marginTop: "30px" }}>
        <h2>Boxes Status</h2>
        <p>🟪 Box A (Violet): {boxes.A}</p>
        <p>🟧 Box B (Orange): {boxes.B}</p>
        <p>🟩 Box C (Green): {boxes.C}</p>
        <p>⬜ Box D (White): {boxes.D}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={choice1} style={{ padding: "8px 12px", margin: "5px" }}>
          Choice 1 (Double Balls)
        </button>
        <button onClick={choice2} style={{ padding: "8px 12px", margin: "5px" }}>
          Choice 2 (Push to D)
        </button>
        <button onClick={choice3} style={{ padding: "8px 12px", margin: "5px" }}>
          Choice 3 (Odd → Even)
        </button>
      </div>
    </div>
  );
}

export default App;
