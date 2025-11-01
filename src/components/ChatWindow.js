// src/components/ChatWindow.jsx
import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import { getMessagesApi, sendMessageApi } from "../api/api";

const socket = io("http://localhost:5000");

const ChatWindow = ({ sender, receiver }) => {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const scrollRef = useRef();

  // fetch old messages
  useEffect(() => {
    const fetchMessages = async () => {
      const res = await getMessagesApi(sender._id, receiver._id);
      setMessages(res.data);
    };
    fetchMessages();
  }, [receiver]);

  // add user to socket active list
  useEffect(() => {
    socket.emit("addUser", sender._id);

    socket.on("receiveMessage", (data) => {
      if (data.senderId === receiver._id) {
        setMessages((prev) => [...prev, { senderId: data.senderId, text: data.text }]);
      }
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [receiver]);

  // send message
  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;

    const msg = { senderId: sender._id, receiverId: receiver._id, text: newMsg };
    await sendMessageApi(msg);
    socket.emit("sendMessage", msg);
    setMessages((prev) => [...prev, msg]);
    setNewMsg("");
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-window">
      <h3>Chat with {receiver.username}</h3>
      <div className="messages">
        {messages.map((m, idx) => (
          <div
            key={idx}
            ref={scrollRef}
            className={`message ${m.senderId === sender._id ? "sent" : "received"}`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="input-area">
        <input
          type="text"
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;
