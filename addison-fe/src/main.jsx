import React from "react";
import ReactDOM from "react-dom/client";
import AuthApiDataProvider from "./contextApi/auth/authContextApi.jsx";
import App from "./App.jsx";
import "./index.css";
import GlobalApiDataProvider from "./contextApi/global/globalContextApi.jsx";
import AdlerApiDataProvider from "./contextApi/adler/adlerContextApi.jsx";
import EmailApiDataProvider from "./contextApi/email/emailContextApi.jsx";
import VisitorApiDataProvider from "./contextApi/visitors/visitorContextApi.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthApiDataProvider>
      <VisitorApiDataProvider>
        <EmailApiDataProvider>
          <GlobalApiDataProvider>
            <AdlerApiDataProvider>
              <App />
            </AdlerApiDataProvider>
          </GlobalApiDataProvider>
        </EmailApiDataProvider>
      </VisitorApiDataProvider>
    </AuthApiDataProvider>
  </React.StrictMode>,
);
