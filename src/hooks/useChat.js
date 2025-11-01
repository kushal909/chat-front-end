import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";

export default function useChat(currentUser, chatWith) {
  const socket = useSocket();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!socket || !currentUser) return;
    socket.emit("addUser", currentUser._id);
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => socket.off("receiveMessage");
  }, [socket, currentUser]);

  const sendMessage = (text) => {
    if (!socket || !text.trim()) return;
    const msg = { senderId: currentUser._id, receiverId: chatWith._id, text };
    socket.emit("sendMessage", msg);
    setMessages((prev) => [...prev, msg]);
  };

  return { messages, sendMessage };
}
