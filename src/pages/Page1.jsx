import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import paw from "../assets/paw.gif";
import luck from "../assets/luck.png";

export default function Page1() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  // Load previous answer
  useEffect(() => {
    const saved = localStorage.getItem("answer1");
    if (saved) setSelected(Number(saved));
  }, []);

  // Save selection + scoring
  const handleSelect = (num) => {
    setSelected(num);
    localStorage.setItem("answer1", num);
    localStorage.setItem("score1", num === 2 ? 25 : 0);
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

      {/* CENTERED WRAPPER */}
      <div className="w-full h-full flex justify-center items-center relative z-10">

        {/* ⭐ SHADOW RECTANGLE BEHIND MAIN RECTANGLE */}
 
<div
  style={{
    position: "absolute",
    width: "83vw",                     
    height: "85vh",                    
    borderRadius: "42px",
    background:
      "linear-gradient(112.86deg, rgba(255, 255, 255, 0.45) -6.68%, rgba(255, 255, 255, 0.18) 45.63%, rgba(255, 255, 255, 0.45) 103.45%)",
    top: "calc(40% - 32vh)",            
    left: "calc(50% - 41.5vw)",

    zIndex: 0,
  }}
/>


        {/* MAIN RECTANGLE */}
        <div
          className="relative flex justify-center"
          style={{
            width: "80.2vw",
            height: "79.2vh",
            background: "rgba(244, 253, 255, 1)",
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
              background: "linear-gradient(90deg, #15313D 0%, #3CABDA 100%)",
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
              background: "rgba(255, 255, 255, 1)",
              borderRadius: "8px",
              fontFamily: "Manrope, sans-serif",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "24px",
              color: "rgba(21, 49, 61, 1)",
            }}
          >
            Answer all questions to see your results
          </p>

          {/* PROGRESS BAR */}
          <div className="absolute flex gap-8" style={{ top: "200px" }}>
            <div style={{ width: "180px", borderTop: "8px solid rgba(21,49,61,1)" }} />
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
            <div style={{ width: "180px", borderTop: "2px solid rgba(227,227,227,1)" }} />
          </div>

          {/* QUESTION BOX */}
          <div
            className="absolute"
            style={{
              top: "230px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "650px",
              height: "50px",
              background:
                "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)",
              border: "1px solid rgba(150, 229, 255, 1)",
              borderRadius: "10px",
              padding: "5px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(21,49,61,1)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            1. What sound does a cat make?
          </div>

          {/* OPTION 1 */}
          <div
            onClick={() => handleSelect(1)}
            onMouseEnter={() => setHovered(1)}
            onMouseLeave={() => setHovered(null)}
            className="absolute cursor-pointer"
            style={{
              top: "300px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "650px",
              height: "50px",
              background:
                selected === 1 || hovered === 1
                  ? "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)"
                  : "linear-gradient(89.72deg, rgba(198,233,247,0.1) 0.09%, rgba(229,248,255,0.1) 99.91%)",
              border:
                selected === 1
                  ? "1px solid rgba(150, 229, 255, 0.5)"
                  : "1px solid rgba(150,229,255,1)",
              borderRadius: "10px",
              padding: "5px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(21,49,61,1)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "18px",
              fontWeight: "600",
              transition: "0.2s ease",
            }}
          >
            Bhau-Bhau
          </div>

          {/* OPTION 2 */}
          <div
            onClick={() => handleSelect(2)}
            onMouseEnter={() => setHovered(2)}
            onMouseLeave={() => setHovered(null)}
            className="absolute cursor-pointer"
            style={{
              top: "360px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "650px",
              height: "50px",
              background:
                selected === 2 || hovered === 2
                  ? "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)"
                  : "linear-gradient(89.72deg, rgba(198,233,247,0.1) 0.09%, rgba(229,248,255,0.1) 99.91%)",
              border:
                selected === 2
                  ? "1px solid rgba(150, 229, 255, 0.5)"
                  : "1px solid rgba(150,229,255,1)",
              borderRadius: "10px",
              padding: "5px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(21,49,61,1)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "18px",
              fontWeight: "600",
              transition: "0.2s ease",
            }}
          >
            Meow-Meow
          </div>

          {/* OPTION 3 */}
          <div
            onClick={() => handleSelect(3)}
            onMouseEnter={() => setHovered(3)}
            onMouseLeave={() => setHovered(null)}
            className="absolute cursor-pointer"
            style={{
              top: "420px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "650px",
              height: "50px",
              background:
                selected === 3 || hovered === 3
                  ? "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)"
                  : "linear-gradient(89.72deg, rgba(198,233,247,0.1) 0.09%, rgba(229,248,255,0.1) 99.91%)",
              border:
                selected === 3
                  ? "1px solid rgba(150, 229, 255, 0.5)"
                  : "1px solid rgba(150,229,255,1)",
              borderRadius: "10px",
              padding: "5px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(21,49,61,1)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "18px",
              fontWeight: "600",
              transition: "0.2s ease",
            }}
          >
            Oink-Oink
          </div>

          {/* LUCK + PAW */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <img
              src={luck}
              alt="Best of Luck"
              style={{
                width: "160px",
                marginBottom: "6px",
                marginLeft: "-60%",
                userSelect: "none",
                pointerEvents: "none",
              }}
            />

            <img
              src={paw}
              alt="paw"
              style={{
                width: "80px",
                height: "80px",
                objectFit: "contain",
                userSelect: "none",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* NAVIGATION BUTTONS */}
          <div
            className="absolute flex gap-4"
            style={{
              top: "490px",
              left: "calc(50% + 375px)",
              transform: "translateX(-100%)",
            }}
          >
            <button
              disabled
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "16px",
                background:
                  "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)",
                color: "rgba(120,120,120,0.4)",
                cursor: "not-allowed",
                opacity: 0.6,
                fontSize: "26px",
              }}
            >
              ←
            </button>

            <Link
              to="/page2"
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "16px",
                background:
                  "linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)",
                color: "rgba(21,49,61,1)",
                fontSize: "26px",
                display: "flex",
                justifyContent: "center",
                textDecoration: "none",
                alignItems: "center",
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
