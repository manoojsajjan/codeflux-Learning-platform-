import React from "react";
import { useNavigate } from "react-router-dom";
import "./LearningGuide.css";

function LearningGuide() {

  const navigate = useNavigate();

  return (
    <div className="learningPage">

      <div className="learningHero">

        <h1>🚀 Welcome to CodoFlux Learning</h1>
        <p>
          Master programming step-by-step by solving real coding problems.
        </p>

        <button
          className="startBtn"
          onClick={() => navigate("/dsa")}
        >
          Start Learning
        </button>

      </div>


      <div className="rulesContainer">

        <h2>📘 How This Platform Works</h2>

        <div className="rulesGrid">

          <div className="ruleCard">
            <h3>1️⃣ Start From Basics</h3>
            <p>
              Begin with beginner concepts and build your knowledge step by step.
            </p>
          </div>

          <div className="ruleCard">
            <h3>2️⃣ Solve Problems</h3>
            <p>
              Solve coding challenges to unlock the next concept.
            </p>
          </div>

          <div className="ruleCard">
            <h3>3️⃣ Unlock Next Topic</h3>
            <p>
              Once you complete the required problems, the next concept becomes available.
            </p>
          </div>

          <div className="ruleCard">
            <h3>4️⃣ Build Your Streak</h3>
            <p>
              Practice daily to increase your learning streak.
            </p>
          </div>

          <div className="ruleCard">
            <h3>5️⃣ Compete in Leaderboard</h3>
            <p>
              Your rank improves as you solve more problems.
            </p>
          </div>

          <div className="ruleCard">
            <h3>6️⃣ Use AI Assistant</h3>
            <p>
              Ask coding questions and get help instantly using AI.
            </p>
          </div>

        </div>

      </div>


      <div className="learningPath">

        <h2>🧭 Learning Path</h2>

        <div className="pathFlow">

          <div className="pathStep">Basics</div>
          <div className="arrow">→</div>
          <div className="pathStep">Practice</div>
          <div className="arrow">→</div>
          <div className="pathStep">Advanced Problems</div>
          <div className="arrow">→</div>
          <div className="pathStep">Leaderboard</div>

        </div>

      </div>

    </div>
  );
}

export default LearningGuide;