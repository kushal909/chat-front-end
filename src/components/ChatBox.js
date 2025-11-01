import { useState, useRef, useEffect } from "react";
import useChat from "../hooks/useChat";

export default function ChatBox({ currentUser, chatWith }) {
  const [message, setMessage] = useState("");
  const { messages, sendMessage } = useChat(currentUser, chatWith);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="p-4 border rounded w-96 bg-white shadow">
      <h2 className="font-bold mb-2 text-center text-blue-600">
        Chat with {chatWith.name}
      </h2>
      <div className="h-64 overflow-y-auto border mb-2 p-2 bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-1 ${
              msg.senderId === currentUser._id ? "text-right" : "text-left"
            }`}
          >
            <p
              className={`inline-block px-2 py-1 rounded ${
                msg.senderId === currentUser._id
                  ? "bg-blue-300"
                  : "bg-green-200"
              }`}
            >
              {msg.text}
            </p>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="flex">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-1 flex-grow rounded"
          placeholder="Type a message..."
        />
        <button
          onClick={() => {
            sendMessage(message);
            setMessage("");
          }}
          className="bg-blue-500 text-white px-3 py-1 ml-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
