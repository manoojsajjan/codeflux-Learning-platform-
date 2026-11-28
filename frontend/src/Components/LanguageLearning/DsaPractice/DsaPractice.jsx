import React from "react";
import { useParams } from "react-router-dom";
import dsaData from "../../data/DSAData.json"

function DSAQuestion() {
  const { id } = useParams();
  const question = dsaData.find(q => q.id === parseInt(id));

  return (
    <div className="question-container">
      <h2>{question.title}</h2>
      <p><strong>Category:</strong> {question.category}</p>
      <p><strong>Difficulty:</strong> {question.difficulty}</p>

      <h3>Description</h3>
      <p>{question.description}</p>

      <h3>Example</h3>
      <p><strong>Input:</strong> {question.example.input}</p>
      <p><strong>Output:</strong> {question.example.output}</p>

      <textarea
        placeholder="Write your solution here..."
        rows="10"
        style={{ width: "100%" }}
      />

      <button>Submit</button>
    </div>
  );
}

export default DSAQuestion;