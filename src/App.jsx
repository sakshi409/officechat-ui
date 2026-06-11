import { useEffect, useState } from "react";
import "./App.css";
import API from "./services/api";

function App() {

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const loadMessages = async () => {
    const response = await API.get("/messages");
    setMessages(response.data);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const sendMessage = async () => {

    if (text.trim() === "") return;

    await API.post("/messages", {
      sender: "Saksh",
      receiver: "Friend",
      content: text,
      timestamp: new Date().toISOString()
    });

    setText("");

    loadMessages();
  };

  return (
    <div className="app">

      <div className="sidebar">
        <div className="logo">
          💬 Office Chat
        </div>

        <div className="user-card">
          <div className="avatar">S</div>

          <div>
            <h4>Saksh</h4>
            <p>Online</p>
          </div>
        </div>
      </div>

      <div className="chat-section">

        <div className="chat-header">
          💬 General Chat
        </div>

        <div className="chat-body">

          {messages.map((msg) => (

            <div
              key={msg.id}
              className={
                msg.sender === "Saksh"
                  ? "message right"
                  : "message left"
              }
            >
              {msg.content}
            </div>

          ))}

        </div>

        <div className="chat-footer">

          <input
            type="text"
            placeholder="Type message..."
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />

          <button onClick={sendMessage}>
            ➤
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;