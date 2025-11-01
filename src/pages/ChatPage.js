import ChatBox from "../components/ChatBox";

export default function ChatPage({ currentUser, chatWith }) {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <ChatBox currentUser={currentUser} chatWith={chatWith} />
    </div>
  );
}
