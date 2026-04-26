import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  if (isLoggedIn) return <Dashboard />;

  return showRegister ? (
    <Register onSwitch={() => setShowRegister(false)} />
  ) : (
    <Login
      onLogin={() => setIsLoggedIn(true)}
      onSwitch={() => setShowRegister(true)}
    />
  );
}

export default App;