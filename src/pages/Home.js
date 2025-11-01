// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { getAllUsers } from "../api/api";
import ChatWindow from "../components/ChatWindow";

const Home = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await getAllUsers();
      setUsers(res.data.filter((u) => u._id !== user._id));
    };
    fetchUsers();
  }, [user]);

  return (
    <div className="home">
      <div className="sidebar">
        <h3>Welcome, {user.username}</h3>
        <h4>Available Users</h4>
        {users.map((u) => (
          <div
            key={u._id}
            className={`user ${currentChat?._id === u._id ? "active" : ""}`}
            onClick={() => setCurrentChat(u)}
          >
            {u.username}
          </div>
        ))}
      </div>

      <div className="chat-section">
        {currentChat ? (
          <ChatWindow sender={user} receiver={currentChat} />
        ) : (
          <p>Select a user to start chat</p>
        )}
      </div>
    </div>
  );
};

export default Home;
