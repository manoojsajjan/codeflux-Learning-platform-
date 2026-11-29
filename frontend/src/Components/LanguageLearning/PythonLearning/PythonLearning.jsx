import React, { useContext, useEffect, useState } from "react";
import pythonData from "../../data/pythonData.json";
import './PythonLearning.css'
import { useNavigate } from "react-router-dom";
import UserContext from "../../Context";

function PythonLearning() {

  const { questionPract, setPracticeQues, userLearnDetails, loading, setPracticeLang, gettingAllData } = useContext(UserContext)

  let storedData = JSON.parse(localStorage.getItem("userDetails"));
  let currQues = storedData?.pythonLearning || 0;
  console.log(currQues, typeof (currQues))
  useEffect(() => {
    gettingAllData();
}, [gettingAllData]);
  useEffect(() => {
    setPracticeLang("runpy");
  }, [setPracticeLang("runpy")]);

  const topics = pythonData.topics;
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  const topic = topics[index];

  useEffect(() => {
    if (userLearnDetails) {
      setIndex(userLearnDetails.pythonLearning || 0);
    }
  }, [userLearnDetails]);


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
    setPracticeQues(topic)
    // questionPract(index,"python")
    navigate(`/test/python/${index}`)
  };


  return (
    <>
      {
        loading ? (
          <div><h1>Loading</h1></div>
        ) : (
          <div className="learningLayout">
            {/* SIDEBAR */}
            <div className="sidebar">
              <h3>Contents</h3>

              {topics.map((t, i) => {
                const unlocked = i <= (userLearnDetails?.pythonLearning || 0);

                return (
                  <div
                    key={i}
                    className={`sidebar-item ${i === index ? "active" : ""} ${!unlocked ? "locked" : ""}`}
                    onClick={() => unlocked && setIndex(i)}
                  >
                    {unlocked ? "✅" : "🔒"} {t.title}
                  </div>
                );
              })}
            </div>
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
                  {
                    userLearnDetails?.pythonLearning > index ? (
                      <button
                        className="navBtn"
                        onClick={nextTopic}
                        disabled={index === topics.length - 1}
                      >
                        Next ➡
                      </button>
                    ) : null
                  }


                </div>

              </div>

            </div>
          </div>
        )
      }
    </>
  );
}

export default PythonLearning;
