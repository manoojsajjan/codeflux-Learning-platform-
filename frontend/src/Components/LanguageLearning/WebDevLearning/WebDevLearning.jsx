import React, {useState} from "react";
import pythonData from "../../data/WebDevData.json";


function WebDevLearning() {
  const topics = pythonData.topics;
  const [index, setIndex] = useState(0);

  const topic = topics[index];

  const progress = ((index + 1) / topics.length) * 100;

  const nextTopic = () => {
    if (index < topics.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevTopic = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const practiceTopic = () => {
    alert(`Practice: ${topic.title}`);
    // you can navigate to editor page here
  };

  return (
    
    <div className="learningContainer">

      {/* Progress Bar */}
      <div className="progressWrapper">
        <div className="progressBar">
          <div
            className="progressFill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="progressText">
          {index + 1} / {topics.length} Completed
        </p>
      </div>

      {/* Topic Card */}
      <div className="topicCard">

        <h1 className="topicTitle">{topic.title}</h1>

        <p className="topicDescription">
          {topic.description}
        </p>

        {/* Example */}
        {topic.example && (
          <div className="exampleBox">
            <h3>Example</h3>
            <pre>{topic.example}</pre>
            <h4>Output:</h4>
            <pre className="output">{topic.output}</pre>
          </div>
        )}

        {/* Methods */}
        {topic.methods && (
          <div className="methodsBox">
            <h3>Methods</h3>
            {topic.methods.map((method, i) => (
              <div key={i} className="methodCard">
                <h4>{method.name}</h4>
                <p>{method.description}</p>
                <pre>{method.example}</pre>
                <pre className="output">{method.output}</pre>
              </div>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="btnGroup">

          <button
            className="navBtn"
            onClick={prevTopic}
            disabled={index === 0}
          >
            ⬅ Back
          </button>

          <button
            className="practiceBtn"
            onClick={practiceTopic}
          >
            Practice
          </button>

          <button
            className="navBtn"
            onClick={nextTopic}
            disabled={index === topics.length - 1}
          >
            Next ➡
          </button>

        </div>

      </div>

    </div>
  );
}

export default WebDevLearning;
