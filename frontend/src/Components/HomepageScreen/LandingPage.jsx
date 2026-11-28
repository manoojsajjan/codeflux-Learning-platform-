import React, { useEffect, useState } from "react";
// import "./LandingPage.css";
import { useNavigate } from "react-router-dom";

const texts = [
  "Think.",
  "Speak.",
  "Code.",
  "Repeat.",
];

function LandingPage() {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const navigate=useNavigate()

  // Typing animation
  useEffect(() => {
    if (charIndex < texts[index].length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + texts[index][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => {
        setDisplayText("");
        setCharIndex(0);
        setIndex((prev) => (prev + 1) % texts.length);
      }, 1000);
    }
  }, [charIndex, index]);

  return (
    <div className="landingContainer">

      {/* Background Glow */}
      <div className="gradient-bg"></div>

      {/* Hero Section */}
      <div className="hero">
        <h1 className="logo">CodoFlux</h1>

        <h2 className="typing">
          {displayText}
          <span className="cursor">|</span>
        </h2>

        <p className="subtext">
          Execute any language. Master DSA. Learn faster with AI.
        </p>

        <div className="buttons">
          <button onClick={()=>navigate("/editor/python")} className="btn primary">Start Coding</button>
          <button onClick={()=>navigate("/learningGuid")} className="btn secondary">Explore Platform</button>
        </div>
      </div>

      {/* Floating Code Card */}
      <div className="codeCard">
        <pre>
          {`// Java Example
public class Hello {
  public static void main(String[] args){
    System.out.println("Hello CodoFlux");
  }
}`}
        </pre>
      </div>
    </div>
  );
}

export default LandingPage;