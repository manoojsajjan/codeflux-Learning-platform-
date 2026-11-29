import React, { useContext, useEffect, useState } from "react";
import "./PythonTests.css"
import { useNavigate, useParams } from "react-router-dom";
import UserContext from "../../Context";

function PracticePage() {
  const { id,lang } = useParams();
  console.log(id);
  const [running, setRunning] = useState(false);
  const { practiceQues, practiceLang, UpdateUserLearnDetails, questionPract, loading } = useContext(UserContext)
  // const [question, setQuestion] = useState(practiceQues.problem.question)
  const [code, setCode] = useState();

  const [output, setOutput] = useState("");
  const [showStars, setShowStars] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    UpdateUserLearnDetails();
  }, [showStars])

  useEffect(() => {
    questionPract(id, lang)
  }, [])

  // const expectedOutput = practiceQues.problem.expectedOutput;

  const runCode = async () => {
    setRunning(true)
    try {
      const res = await fetch(`https://https-github-com-manoojsajjan.onrender.com/${practiceLang}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();
      setOutput(data.output);

      if (data.output.trim() === practiceQues.problem.expectedOutput) {
        setShowStars(true);
        let prevDetails = JSON.parse(localStorage.getItem("userDetails"));

        if (practiceLang === "runc") {
          prevDetails.cLearning = parseInt(id) + 1;
        } if (practiceLang === "runpy") {
          prevDetails.pythonLearning = parseInt(id) + 1;
        } if (practiceLang === "runjava") {
          prevDetails.javaLearning = parseInt(id) + 1;
        } if (practiceLang === "runr") {
          prevDetails.rLearning = parseInt(id) + 1;
        }
        if (practiceLang === "rundart") {
          prevDetails.dartLearning = parseInt(id) + 1;
        }
        if (practiceLang === "runjs") {
          prevDetails.javaScriptLearning = parseInt(id) + 1;
        }


        localStorage.setItem("userDetails", JSON.stringify(prevDetails));

        setTimeout(() => {
          setShowStars(false);
          navigate(-1)
        }, 4000);
      }
      setRunning(false)

    } catch (err) {
      setOutput("Server Error");
      setRunning(false)
    }
  };

  return (
    <>
      {
        loading ? (
          <h1>loading</h1>
        ) : (<div className="practiceContainer">

            {/* Celebration Stars */}
            {showStars && (
              <div className="celebration">
                <div className="star">⭐</div>
                <div className="star">⭐</div>
                <div className="star">⭐</div>
                <h2 className="successText">Congratulations 🎉</h2>
              </div>
            )}

            <h1 className="practiceTitle">{practiceQues.title}</h1>

            <div className="questionBox">
              <h3>Problem</h3>
              <p>
                {practiceQues.problem.question}
              </p>
            </div>

            <div className="editorSection">

              <textarea
                className="codeEditor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <div className="outputSection">
                <h3>Output</h3>
                <pre>{output}</pre>
              </div>

            </div>

            <button className="runBtn" onClick={runCode} disabled={running}>
              {running ? "Running..." : "Run Code ▶"}
            </button>
            <button
              className="runBtn"
              style={{ background: "#334155", marginTop: "10px" }}
              onClick={() => setCode("#" + practiceQues.problem.question)}
            >
              Reset Code
            </button>

          </div>)
      }
    </>
  );
}

export default PracticePage;
