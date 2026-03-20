import { useState } from "react";
import ResultCard from "./components/ResultCard";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setResult(null);

    if (!text.trim()) {
      setError("⚠️ Please enter some text.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data);
    } catch (err) {
      setError("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-bg">
      <div className="container">
        <h1>✨ AI Text Summarizer</h1>
        <p className="subtitle">
          Convert unstructured text into smart insights instantly
        </p>

        <textarea
          placeholder="Paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={handleSubmit}>
          🚀 Summarize Text
        </button>

        {loading && <Loader />}
        {error && <p className="error">{error}</p>}
        {result && <ResultCard data={result} />}
      </div>
    </div>
  );
}

export default App;