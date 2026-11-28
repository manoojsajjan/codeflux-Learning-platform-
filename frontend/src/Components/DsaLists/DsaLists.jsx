import React,{useContext} from "react";
import { useNavigate } from "react-router-dom";
import dsaData from "../data/DSAData.json";
import "./DsaLists.css";
import UserContext from "../Context";

function DSAPage() {

  const navigate = useNavigate();
  const { userLearnDetails, handleDSaQues } = useContext(UserContext);

  const solvedQuestions = userLearnDetails?.dsaLearning || [];

  const questions = dsaData.map(q => ({
    ...q,
    solved: solvedQuestions.includes(q.id)
  }));

  const solvedCount = questions.filter(q => q.solved).length;

  const onHandleDsaQuest = (q,id) => {
    handleDSaQues(id)
    navigate(`/dsaQuestion/${id}`)
  }

  return (
    <div className="dsaContainer">

      <div className="dsaHeader">
        <h1>🚀 DSA Practice</h1>

        <div className="progressBox">
          <span>{solvedCount} / {questions.length} Solved</span>

          <div className="progressBar">
            <div
              className="progressFill"
              style={{width:`${(solvedCount/questions.length)*100}%`}}
            />
          </div>
        </div>

      </div>

      <div className="dsaGrid">

        {questions.map((q) => (
          <div
            key={q.id}
            className={`dsaCard ${q.difficulty.toLowerCase()}`}
            onClick={() => onHandleDsaQuest(q,q.id)}
          >

            <div className="cardTop">
              <span className="questionId">#{q.id}</span>

              {q.solved && (
                <span className="solvedBadge">✔</span>
              )}
            </div>

            <h3 className="questionTitle">{q.title}</h3>

            <p className="category">{q.category}</p>

            <div className="cardBottom">

              <span className={`difficulty ${q.difficulty.toLowerCase()}`}>
                {q.difficulty}
              </span>

              {q.solved ? (
                <span className="status solved">Solved</span>
              ) : (
                <span className="status unsolved">Unsolved</span>
              )}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default DSAPage;