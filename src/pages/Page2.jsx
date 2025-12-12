import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Page2() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  // Load saved answer
  useEffect(() => {
    const saved = localStorage.getItem("answer2");
    if (saved) {
      setSelected(Number(saved));
    }
  }, []);

  const handleSelect = (num) => {
    setSelected(num);
    localStorage.setItem("answer2", num);
    localStorage.setItem("score2", num === 2 ? 25 : 0);
  };

  return (
    <div
      className="w-full h-screen relative"
      style={{
        background:
          "linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)",
      }}
    >
      {/* BLUR */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(200px)",
          WebkitBackdropFilter: "blur(200px)",
        }}
      />

      <div className="w-full h-full flex justify-center items-center relative z-10">

        {/* ⭐ SHADOW RECTANGLE  */}
        <div
          style={{
            position: "absolute",
            width: "83vw",
            height: "85vh",
            borderRadius: "42px",
            background:
              "linear-gradient(112.86deg, rgba(255,255,255,0.55) -6.68%, rgba(255,255,255,0.22) 45.63%, rgba(255,255,255,0.55) 103.45%)",
            top: "calc(40% - 32vh)",
            left: "calc(50% - 41.5vw)",
            zIndex: 0,
            filter: "blur(1px)",
          }}
        />

        {/* MAIN CARD */}
        <div
          className="relative flex justify-center"
          style={{
            width: "80.2vw",
            height: "79.2vh",
            background: "rgba(244,253,255,1)",
            borderRadius: "42px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            zIndex: 2,
          }}
        >

          {/* TITLE */}
          <h1
            className="absolute"
            style={{
              width: "919px",
              fontFamily: "'DM Serif Display', serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "80px",
              lineHeight: "85px",
              letterSpacing: "-4px",
              textAlign: "center",
              background: "linear-gradient(90deg,#15313D 0%,#3CABDA 100%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              marginTop: "40px",
            }}
          >
            Test Your Knowledge
          </h1>

          {/* SUBTITLE */}
          <p
            className="absolute"
            style={{
              top: "120px",
              padding: "6px 14px",
              background: "rgba(255,255,255,1)",
              borderRadius: "8px",
              fontFamily: "Manrope",
              fontWeight: 500,
              fontSize: "20px",
              color: "rgba(21,49,61,1)",
            }}
          >
            Answer all questions to see your results
          </p>

          {/* PROGRESS (2nd highlighted) */}
          <div className="absolute flex gap-8" style={{ top: "200px" }}>
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
            <div style={{ width: "180px", borderTop: "8px solid rgba(21,49,61,1)" }} />
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
          </div>

          {/* QUESTION FRAME */}
          <div
            className="absolute"
            style={{
              top: "230px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "650px",
              height: "50px",
              background: "linear-gradient(89.72deg,#C6E9F7 0.09%,#E5F8FF 99.91%)",
              border: "1px solid rgba(150,229,255,1)",
              borderRadius: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontFamily: "Manrope",
              color: "rgba(21,49,61,1)",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            2. What would you probably find in your fridge?
          </div>

          {/* OPTION FUNCTION */}
          {[
            { id: 1, label: "Shoes" },
            { id: 2, label: "Icecream" },
            { id: 3, label: "Books" },
          ].map((opt, i) => (
            <div
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              onMouseEnter={() => setHovered(opt.id)}
              onMouseLeave={() => setHovered(null)}
              className="absolute cursor-pointer"
              style={{
                top: `${300 + i * 60}px`,
                left: "50%",
                transform: "translateX(-50%)",
                width: "650px",
                height: "50px",
                background:
                  selected === opt.id || hovered === opt.id
                    ? "linear-gradient(89.72deg,#C6E9F7 0.09%,#E5F8FF 99.91%)"
                    : "linear-gradient(89.72deg,rgba(198,233,247,0.1) 0.09%,rgba(229,248,255,0.1) 99.91%)",
                border:
                  selected === opt.id
                    ? "1px solid rgba(150,229,255,0.5)"
                    : "1px solid rgba(150,229,255,1)",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Manrope",
                fontSize: "18px",
                fontWeight: "600",
                color: "rgba(21,49,61,1)",
                transition: "0.2s ease",
              }}
            >
              {opt.label}
            </div>
          ))}

          {/* NAVIGATION BUTTONS */}
          <div
            className="absolute flex gap-4"
            style={{
              top: "490px",
              left: "calc(50% + 375px)",
              transform: "translateX(-100%)",
            }}
          >
            <Link
              to="/"
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "16px",
                background: "linear-gradient(89.72deg,#C6E9F7 0.09%,#E5F8FF 99.91%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "26px",
                color: "rgba(21,49,61,1)",
                textDecoration: "none",
              }}
            >
              ←
            </Link>

            <Link
              to="/page3"
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "16px",
                background: "linear-gradient(89.72deg,#C6E9F7 0.09%,#E5F8FF 99.91%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "26px",
                color: "rgba(21,49,61,1)",
                textDecoration: "none",
              }}
            >
              →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
