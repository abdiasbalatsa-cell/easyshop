
import { useEffect, useState } from "react";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/health`)
      .then((response) => response.json())
      .then((data) => setApiStatus(data.message))
      .catch(() => setApiStatus("API connection failed"));
  }, []);

  return (
    <main>
      <h1>Welcome to EasyShop</h1>
      <p>Your online shopping platform.</p>

      <h2>Backend status:</h2>
      <p>{apiStatus}</p>
    </main>
  );
}

export default App;
