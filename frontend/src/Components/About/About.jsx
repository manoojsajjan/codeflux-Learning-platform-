import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">

      <div className="about-hero">
        <h1>🚀 About Codo-File</h1>
        <p>
          Learn programming, practice DSA, and build your coding skills
          with an AI-powered learning platform.
        </p>
      </div>

      <div className="about-content">

        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>
            Our goal is to help students learn programming easily with
            real-time practice, AI assistance, and structured learning paths.
          </p>
        </div>

        <div className="about-card">
          <h2>💡 What We Offer</h2>
          <ul>
            <li>✔ Interactive Code Editor</li>
            <li>✔ DSA Practice Problems</li>
            <li>✔ AI Doubt Solver</li>
            <li>✔ Leaderboard & Ranking</li>
            <li>✔ Multi-language Support</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>🔥 Why Choose Us?</h2>
          <p>
            Unlike other platforms, we combine learning + practice + AI
            in one place to boost your coding journey faster.
          </p>
        </div>

      </div>

    </div>
  );
}

export default About;