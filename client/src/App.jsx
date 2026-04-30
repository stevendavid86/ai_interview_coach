import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect, useState } from "react";

function App() {
  const [question, setQuestion] = useState("");

  const getQuestion = async () => {
    const res = await fetch("http://localhost:3000/questions/generate", {
      method: "POST"
    });
    const data = await res.json();
    setQuestion(data.question);
  };

  return (
    <div>
      <h1>
        AI Interview Coach
      </h1>
      <button onClick={getQuestion}>
        Generate Question
      </button>
      <p>{question}</p>
    </div>
  );
}

export default App;
