import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const getQuote = async () => {
    try {
    setIsLoading(true);
    const response = await axios.get("https://api.api-ninjas.com/v1/quotes", {
      headers: {
        "X-Api-Key": "2D8JdfOXVuhPYnJoC9YTTg==qlUdE3cqdrHDKK2J",
        "Content-Type": "application/json",
      },
    });
    setQuote(response.data[0].quote);
    setAuthor(response.data[0].author);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    setQuote("⚠️ Failed to load quote.");
    setAuthor("");
  } finally {
    setIsLoading(false);
  }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="App">
      <div className="quote-card">
        <h3 className="quote-text"> {isLoading ? "⏳ Loading..." : quote}</h3>
        <h3 className="quote-author">- {isLoading ?'-':author}</h3>
        <button className="quote-btn" onClick={getQuote}>
          🔁 Quote me again
        </button>
      </div>
    </div>
  );
}

export default App;
