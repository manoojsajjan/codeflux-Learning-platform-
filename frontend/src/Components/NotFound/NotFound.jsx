import React from "react";
import "./NotFound.css";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <div className="content">
        <h1 className="error-code">404</h1>
        <h2 className="title">Page Not Found</h2>
        <p className="description">
          Oops! The page you are looking for doesn’t exist or has been moved.
        </p>

        <button className="home-btn" onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;