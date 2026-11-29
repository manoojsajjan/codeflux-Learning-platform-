import React, { useContext, useEffect, useState } from "react";
import "./DsaExecuter.css"
import UserContext from "../Context";
import Confetti from "react-confetti";
import DsaQuestion from '../data/DSAData.json'
import { useNavigate, useParams } from "react-router-dom";

function DsaExecutor() {
    const { updateDsaUserData, currentQuestionDsa, handleDSaQues, loading, UpdateUserLearnDetails } = useContext(UserContext);
    const { did } = useParams();
    const navigate = useNavigate();
    const [language, setLanguage] = useState("runpy");
    const [solved, setSolved] = useState(false);
    const [code, setCode] = useState("");
    const [output, setOutput] = useState("");
    const [running, setRunning] = useState(false);
    const [result, setResult] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [customInput, setCustomInput] = useState("");
    const [cheated, setCheated] = useState(false);
    const [theme, setTheme] = useState("dark");

    const handleShowAnswer = () => {

        if (!showAnswer) {
            const confirm = window.confirm(
                "⚠ If you view the answer, this problem will NOT be counted!"
            );

            if (!confirm) return;

            setCheated(true); // 🚨 mark as cheated
        }

        setShowAnswer(!showAnswer);
    };

    useEffect(() => {
        handleDSaQues(did)
    }, [])


    const runCode = async () => {

        setRunning(true);
        setResult(null)

        try {
            const res = await fetch(`https://https-github-com-manoojsajjan.onrender.com/${language}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    code,
                    input: customInput   // ✅ send input
                })
            });

            const data = await res.json();
            console.log(data);
            const userOutput = data.output.trim();

            setOutput(userOutput);

        } catch (err) {

            setOutput("Server Error");

        }

        setRunning(false);

    };

    const submitCode = async () => {

        setRunning(true);

        let passed = 0;
        let failed = 0;

        const results = [];

        try {

            for (let test of currentQuestionDsa.testCases) {

                const res = await fetch(`https://https-github-com-manoojsajjan.onrender.com/${language}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ code })
                });

                let data = await res.json();

                const userOutput = data.output?.trim() || "";
                const expected = String(test.expectedOutput).trim();

                if (userOutput === expected) {
                    passed++;
                    results.push({ status: "Passed", expected });
                } else {
                    failed++;
                    results.push({
                        status: "Failed",
                        expected,
                        got: userOutput
                    });
                }

            }

            setResult({ passed, failed, results });

            // ✅ If all passed
            if (failed === 0 && !cheated) {

                setSolved(true);

                updateDsaUserData(did);
                UpdateUserLearnDetails();

                setTimeout(() => {
                    setSolved(false);
                    navigate(-1);
                }, 4000);
            }

        } catch (err) {
            console.log(err);
        }

        setRunning(false);

    };

    return (
        <>
            {
                loading ? (
                    <h1>Loading</h1>
                ) : (
                    <div className={`executorContainer ${theme}`}>

                        {/* Header */}
                        {solved && <Confetti />}

                        {solved && (
                            <div className="success-popup">
                                🎉 Problem Solved!
                                <p>Great job! Keep your streak going 🔥</p>
                            </div>
                        )}
                        <div className={`executorHeader ${theme}`}>
                            <h2>{currentQuestionDsa.title}</h2>

                            <div className="controls">

                                <button
                                    className="themeBtn"
                                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                >
                                    {theme === "dark" ? "🌙 Dark" : "☀ Light"}
                                </button>

                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                >
                                    <option value="runpy">Python</option>
                                    <option value="runjava">Java</option>
                                </select>



                                <button className="runBtns" onClick={runCode}>
                                    {running ? "Running..." : "Run ▶"}
                                </button>

                                <button className="submitBtn" onClick={submitCode}>
                                    Submit 🚀
                                </button>

                                <button className="answerBtn" onClick={handleShowAnswer}>
                                    {showAnswer ? "Hide Answer" : "Show Answer"}
                                </button>
                                {/* <button className="runBtns" onClick={runCode}>
                                    Run ▶
                                </button>

                                <button className="submitBtn">
                                    Submit
                                </button> */}

                            </div>

                        </div>

                        {/* Main Layout */}

                        <div className="executorMain">

                            {/* Problem Section */}

                            <div className="problemPanel">

                                <h3>Problem</h3>

                                <p>
                                    {currentQuestionDsa.description}
                                </p>

                                <h4>Example</h4>

                                <pre>
                                    <h3>Input</h3>
                                    {currentQuestionDsa.example.input}
                                    <br />

                                    <h3>Output</h3>
                                    {currentQuestionDsa.example.output}
                                </pre>


                                <h4>constraints</h4>
                                <pre>
                                    {currentQuestionDsa.constraints}
                                </pre>

                            </div>
                            {showAnswer && (
                                <div className="answerBox">
                                    <h3>Solution</h3>
                                    <pre>
                                        {DsaQuestion[did].solution.python.join("\n")}
                                        {/* {`# Binary Search Example (Python)

def binary_search(nums, target):
    left, right = 0, len(nums)-1
    
    while left <= right:
        mid = (left + right)//2
        
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1`} */}
                                    </pre>
                                </div>
                            )}

                            {/* Editor Section */}

                            <div className="editorPanel">

                                <textarea
                                    className="codeEditor"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    placeholder="Write your code here..."
                                />

                            </div>

                            <div className="inputBox">
                                <h4>Custom Input</h4>
                                <textarea
                                    placeholder="Enter input (example: 1 2 3 4)"
                                    value={customInput}
                                    onChange={(e) => setCustomInput(e.target.value)}
                                />
                            </div>

                        </div>

                        {/* Output Console */}
                        {/* { result===null   ? ( */}
                        <div className="consolePanel">

                            <h3>Console Output</h3>

                            <pre>{output}</pre>

                        </div>

                        {result && (
                            <div className="resultPanel">

                                <h3>Test Case Result</h3>

                                <p>✅ Passed: {result.passed}</p>
                                <p>❌ Failed: {result.failed}</p>

                                {result.results.map((r, i) => (
                                    <div key={i} className={`testCase ${r.status}`}>
                                        <p>{r.status}</p>

                                        {r.status === "Failed" && (
                                            <>
                                                <p>Expected: {r.expected}</p>
                                                <p>Got: {r.got}</p>
                                            </>
                                        )}
                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                )
            }
        </>
    );

}

export default DsaExecutor;