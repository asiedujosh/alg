import "./App.css";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import MobileNav from "./pages/MobileNav";
import PrivateHire from "./pages/PrivateHire";
import Business from "./pages/Business";
import IndependenceTour from "./pages/IndependenceTour";
import Driver from "./pages/Driver";
import Apply from "./pages/Apply";
import Support from "./pages/support";
import Signup from "./pages/Signup";
import PrivacyPolicy from "./pages/Policy";
import BookForm from "./pages/BookForm";
import ChalewoteTour from "./pages/ChalewoteTour";
import DettyDecemberTour from "./pages/DettyDecemberTour";
import AlgTour from "./pages/AlgTour";
import { GlobalApiData } from "./contextApi/global/globalContextApi";
import { useContext } from "react";
import WhatsAppButton from "./components/whatsAppButton";
// 1. Import the Cookie Consent component
import CookieConsent from "react-cookie-consent";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link, // Added Link to link to policy page
} from "react-router-dom";

function App() {
  const { mobileBar } = useContext(GlobalApiData);

  return (
    <Router>
      <Navbar />
      {mobileBar && <MobileNav />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/independenceTour" element={<IndependenceTour />} />
        <Route path="/support" element={<Support />} />
        <Route path="/chalewoteTour" element={<ChalewoteTour />} />
        <Route path="/dettyDecember" element={<DettyDecemberTour />} />
        <Route path="/private-hire" element={<PrivateHire />} />
        <Route path="/algTours" element={<AlgTour />} />
        <Route path="/driver" element={<Driver />} />
        <Route path="/business" element={<Business />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/bookTour" element={<BookForm />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
      {/* <WhatsAppButton /> */}

      {/* 2. Add the Cookie Consent Banner here */}
      <CookieConsent
        location="bottom"
        buttonText="Accept All"
        declineButtonText="Decline"
        enableDeclineButton
        cookieName="ALG_Transport_Consent"
        style={{
          background: "#1f2937", // Dark slate
          padding: "10px 20px",
          fontSize: "14px",
          alignItems: "center",
        }}
        buttonStyle={{
          background: "#2563eb", // Blue-600
          color: "white",
          fontSize: "13px",
          borderRadius: "5px",
          fontWeight: "600",
          padding: "8px 20px",
        }}
        declineButtonStyle={{
          background: "transparent",
          border: "1px solid #6b7280",
          color: "#9ca3af",
          fontSize: "13px",
          borderRadius: "5px",
          padding: "8px 20px",
        }}
        expires={150}
      >
        We use cookies to enhance your experience. By continuing to visit this
        site you agree to our use of cookies.{" "}
        <Link
          to="/privacy-policy"
          style={{ color: "#60a5fa", textDecoration: "underline" }}
        >
          Read our Policy
        </Link>
      </CookieConsent>
    </Router>
  );
}

export default App;
