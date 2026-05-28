import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Assuming you use react-router
import { MessageCircle } from "lucide-react"; // Common icon library, or use your own
import HeroBanner from "../components/herobanner";
import SubMidSection from "../components/subMidSection";
import AboutSection from "../components/aboutSection";
import MidSection from "../components/midSection";
import ThirdSection from "../components/thirdSection";
import VisitStats from "../components/visitStats";

const Home = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const fabStyle = {
    // Positioning
    position: "fixed",
    bottom: "2rem",
    right: "2rem",
    zIndex: 1000,

    // Look & Feel
    backgroundColor: "#FFD700",
    color: "#000",
    border: "none",
    borderRadius: "50%",
    width: "65px",
    height: "65px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",

    // Animation Logic
    transition: "all 0.3s ease",
    transform: isHovered
      ? "scale(1.1) translateY(-5px)"
      : "scale(1) translateY(0)",
    boxShadow: isHovered
      ? "0 10px 20px rgba(0,0,0,0.3)"
      : "0 4px 12px rgba(0,0,0,0.15)",
  };

  return (
    <>
      <HeroBanner />
      <div className="subContainer">
        <SubMidSection />
        <AboutSection />
        <MidSection />
        <ThirdSection />
        <VisitStats />
      </div>

      {/* Floating Action Button */}
      {/* Floating Action Button with Hover State */}
      <button
        style={fabStyle}
        onClick={() => navigate("/support")}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Navigate to messages"
      >
        <MessageCircle size={30} />
      </button>
    </>
  );
};

export default Home;
