import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={() => setCount(count + 1)}
          style={btnStyle}
        >
          Increase
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={btnStyle}
        >
          Decrease
        </button>

        <button
          onClick={() => setCount(0)}
          style={{ ...btnStyle, backgroundColor: "red" }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

// Button styles
const btnStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  cursor: "pointer",
  backgroundColor: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

export default App;
  