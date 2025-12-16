import { useState } from "react";
import './App.css';


function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAnswer = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8080/api/qa/asking?question=${encodeURIComponent(
          question
        )}`
      );
      const data = await response.text();
      setAnswer(data);
    } catch (err) {
      setAnswer("Error fetching answer");
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchAnswer();
    }
  };

  return (
    
    <div style={{ maxWidth: 600,margin: "50px auto",backgroundImage: "url('/search.jpeg')", textAlign: "center", fontFamily: "Arial" }}>
      <h2>Programming Q&A</h2>
      <textarea
        rows="3"
        placeholder="Type your programming question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyPress={handleKeyPress}
        style={{ width: "100%", padding: 10, fontSize: 16 }}
      />
      <br />
      <button
        onClick={fetchAnswer}
        style={{
          marginTop: 10,
          padding: "10px 20px",
          fontSize: 16,
          cursor: "pointer"
        }}
      >
        {loading ? "Fetching..." : "Get Answer"}
      </button>
      <h3>Answer:</h3>
      <div
        style={{
          minHeight: 50,
          padding: 10,
          border: "1px solid #ccc",
          borderRadius: 5,
          backgroundColor: "#f9f9f9",
          marginTop: 10
        }}
      >
        {answer}
      </div>
    </div>
    
  
  );
}

export default App;
