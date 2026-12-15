
import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const handleAuthentication = (data) => {
    setUser(data.user);
    setToken(data.token);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setCurrentPage("login");
  };

  if (currentPage === "signup") {
    return (
      <Signup
        onSignup={handleAuthentication}
        onShowLogin={() => setCurrentPage("login")}
      />
    );
  }

  // Protect the dashboard from unauthenticated access
  if (!token || !user) {
    return (
      <Login
        onLogin={handleAuthentication}
        onShowSignup={() => setCurrentPage("signup")}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      token={token}
      onLogout={handleLogout}
    />
  );
}

export default App;
