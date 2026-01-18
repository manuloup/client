import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3310/api/employees")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.log("Erreur fetch :", err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>React → Express ✅</h1>
      <pre>{data ? JSON.stringify(data, null, 2) : "Chargement..."}</pre>
    </div>
  );
}

export default App;

