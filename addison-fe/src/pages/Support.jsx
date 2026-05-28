import React, { useState } from "react";
import EmailModal from "../components/emailModal";

const Support = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <div style={pageContainer}>
      <header style={headerStyle}>
        <h1>Help & Support</h1>
        <p>How can we assist you today?</p>
      </header>

      <section style={cardContainer}>
        <div style={supportCard}>
          <h3>Email Our Team</h3>
          <p>Get a response within 24 hours for technical issues.</p>
          <button onClick={toggleModal} style={actionButton}>
            Open Support Form
          </button>
        </div>

        <div style={supportCard}>
          <h3>Knowledge Base</h3>
          <p>Browse our documentation and frequently asked questions.</p>
          <button style={{ ...actionButton, backgroundColor: "#6c757d" }}>
            View Docs
          </button>
        </div>
      </section>

      {/* The Email Modal */}
      <EmailModal isOpen={isModalOpen} onClose={toggleModal} />
    </div>
  );
};

// --- Styles ---
const pageContainer = {
  padding: "40px 20px",
  maxWidth: "1000px",
  margin: "0 auto",
  marginTop: "5%",
  fontFamily: "Arial, sans-serif",
};
const headerStyle = { textAlign: "center", marginBottom: "40px" };
const cardContainer = {
  display: "flex",
  gap: "20px",
  justifyContent: "center",
  flexWrap: "wrap",
};
const supportCard = {
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "24px",
  width: "300px",
  textAlign: "center",
  boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
};
const actionButton = {
  backgroundColor: "#FACC15",
  color: "#000000",
  border: "none",
  padding: "12px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  marginTop: "10px",
};

export default Support;
