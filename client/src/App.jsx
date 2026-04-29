import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000").then((res) => res.text()).then((data) => setMessage(data));
  }, []);

  return (
    <div>
      <h1>AI Interview Coach</h1>
    </div>
  );
}

export default App;
