// src/App.js
import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./pages/Home";
import "./styles.css";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="app">
      {!user ? (
        showRegister ? (
          <Register setShowRegister={setShowRegister} />
        ) : (
          <Login setUser={setUser} setShowRegister={setShowRegister} />
        )
      ) : (
        <Home user={user} />
      )}
    </div>
  );
}

export default App;
