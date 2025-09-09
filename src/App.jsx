import React, { useState } from "react";
import LogisticsLanding from "./pages/LogisticsLanding";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'login':
        return <LoginForm navigateTo={navigateTo} />;
      case 'signup':
        return <SignupForm navigateTo={navigateTo} />;
      default:
        return <LogisticsLanding navigateTo={navigateTo} />;
    }
  };

  return <div>{renderCurrentPage()}</div>;
}

export default App;
