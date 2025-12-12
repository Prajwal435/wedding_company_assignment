import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResultPage() {
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const total =
      Number(localStorage.getItem("score1") || 0) +
      Number(localStorage.getItem("score2") || 0) +
      Number(localStorage.getItem("score3") || 0) +
      Number(localStorage.getItem("score4") || 0);

    setScore(total);
  }, []);

  const restartQuiz = () => {
    localStorage.clear(); // remove all saved answers and scores
    navigate("/");        // go back to page 1
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center"
      style={{
        background: "rgba(244, 253, 255, 1)",
      }}
    >
      <div
        className="flex flex-col items-center"
        style={{
          marginTop: "-120px",
        }}
      >
        {/* KEEP LEARNING */}
        <p
          style={{
            background: "rgba(255, 255, 255, 1)",
            padding: "10px 30px",
            borderRadius: "10px",
            fontFamily: "Manrope, sans-serif",
            fontSize: "14px",
            color: "rgba(21,49,61,1)",
            marginBottom: "20px",
          }}
        >
          Keep Learning!
        </p>

        {/* HEADING */}
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "60px",
            lineHeight: "64px",
            letterSpacing: "-4px",
            textAlign: "center",
            background: "linear-gradient(90deg, #15313D 0%, #3CABDA 100%)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            marginBottom: "20px",
          }}
        >
          Your Final score is
        </h2>

        {/* SCORE DISPLAY */}
        <div className="flex items-center">
          <span
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "100px",
              color: "rgba(38, 101, 128, 1)",
              marginRight: "5px",
            }}
          >
            {score}
          </span>

          <span
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "60px",
              background: "linear-gradient(90deg, #15313D 0%, #3CABDA 100%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              fontStyle: "italic",
            }}
          >
            %
          </span>
        </div>

        {/* START AGAIN BUTTON */}
        <button
          onClick={restartQuiz}
          style={{
            marginTop: "40px",
            padding: "12px 40px",
            borderRadius: "12px",
            background:
              "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)",
            border: "1px solid rgba(150, 229, 255, 0.05)",
            fontFamily: "Manrope, sans-serif",
            fontSize: "18px",
            fontWeight: "600",
            color: "rgba(21,49,61,1)",
            cursor: "pointer",
          }}
        >
          Start Again
        </button>
      </div>
    </div>
  );
}
