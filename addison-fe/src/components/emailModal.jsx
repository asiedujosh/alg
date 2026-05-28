import React, { useState, useContext } from "react";
import { EmailApiData } from "../contextApi/email/emailContextApi";

const EmailModal = ({ isOpen, onClose }) => {
  const { processSendEmail, isLoading } = useContext(EmailApiData);
  const [formData, setFormData] = useState({
    email: "",
    category: "", // This now acts as your subject heading
    message: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mapping category to heading so your backend receives it correctly
    const dataToSubmit = {
      email: formData.email,
      heading: formData.category,
      message: formData.message,
    };

    let response = await processSendEmail(dataToSubmit);
    if (response === true) {
      alert("Message Delivered successfully! We will get back to you soon.");
      setFormData({ email: "", category: "", message: "" });
      onClose();
    } else {
      alert("An error occurred sending message, try again");
    }
  };

  return (
    <div style={overlay}>
      <div style={{ ...modalBody, opacity: isLoading ? 0.8 : 1 }}>
        <div style={modalHeader}>
          <h2 style={{ margin: 0 }}>Compose Message</h2>
          <button onClick={onClose} style={closeX} disabled={isLoading}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={formStyle}>
          {/* Email Input */}
          <div style={inputGroup}>
            <label style={labelStyle}>Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
              style={inputStyle}
              disabled={isLoading}
            />
          </div>

          {/* Category Dropdown (Replacing Subject Heading) */}
          <div style={inputGroup}>
            <label style={labelStyle}>Subject / Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={isLoading}
            >
              <option value="" disabled>
                Select a service
              </option>
              <option value="Private Hire (On demand)">
                Private Hire (On demand)
              </option>
              <option value="Rentals">Rentals</option>
              <option value="Courier">Courier</option>
              <option value="Tours">Tours</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Message Textarea */}
          <div style={inputGroup}>
            <label style={labelStyle}>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              placeholder="Tell us more about your request..."
              required
              style={{ ...inputStyle, resize: "none" }}
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            style={{
              ...submitBtn,
              backgroundColor: isLoading ? "#6c757d" : "#FACC15",
              cursor: isLoading ? "not-allowed" : "pointer",
            }}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Email"}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Styles (Existing Styles Maintained) ---
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.7)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};
const modalBody = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "500px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
};
const modalHeader = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px",
};
const labelStyle = { fontSize: "14px", fontWeight: "600", color: "#444" };
const closeX = {
  background: "none",
  border: "none",
  fontSize: "28px",
  cursor: "pointer",
};
const formStyle = { display: "flex", flexDirection: "column", gap: "15px" };
const inputGroup = { display: "flex", flexDirection: "column", gap: "5px" };
const inputStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px",
};
const submitBtn = {
  padding: "14px",
  color: "#000000",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  fontWeight: "bold",
  marginTop: "10px",
};

export default EmailModal;
