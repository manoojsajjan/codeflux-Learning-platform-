import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import ReactMarkdown from "react-markdown";
import Cookies from 'js-cookie'

function ChatBot({ language }) {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);

  const messagesEndRef = useRef(null);

  useEffect(() => {

    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("chatDate");

    if (lastDate !== today) {
      localStorage.removeItem("chatSession");
      localStorage.setItem("chatDate", today);
    }

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    const res = await fetch("https://https-github-com-manoojsajjan.onrender.com/chat/history", {
      headers: { token: Cookies.get("token") }
    });

    const data = await res.json();
    setHistory(data);

  };

  const loadChat = (session) => {

    const formattedMessages = session.messages.map(msg => ({
      sender: msg.role === "user" ? "user" : "bot",
      text: msg.content
    }));

    setMessages(formattedMessages);

    localStorage.setItem("chatSession", session._id);

    if (!fullscreen) setShowHistory(false);

  };

  const sendMessage = async () => {

    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };

    setMessages(prev => [...prev, userMessage]);

    const text = input;

    setInput("");
    setLoading(true);

    const sessionId = localStorage.getItem("chatSession");

    try {

      const res = await fetch("https://https-github-com-manoojsajjan.onrender.com/chat", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token")
        },

        body: JSON.stringify({
          message: text,
          language,
          sessionId
        })

      });

      const data = await res.json();

      if (!sessionId && data.sessionId) {
        localStorage.setItem("chatSession", data.sessionId);
        fetchHistory();
      }

      const botMessage = { sender: "bot", text: data.reply };

      setMessages(prev => [...prev, botMessage]);

    } catch {

      setMessages(prev => [...prev, {
        sender: "bot",
        text: "⚠ AI unavailable"
      }]);

    }

    setLoading(false);

  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const startNewChat = () => {
    setMessages([])
    localStorage.removeItem("chatSession")
  }

  if (!open)
    return (
      <div class="ai-helper">
        <div>
          <button
            className="chat-open-btn ai-icon"
            onClick={() => setOpen(true)}
          >
            AI
          </button>
        </div>
        <span class="ai-text">Ask AI for Coding Help</span>
      </div>
    );

  return (

    <div className={`chat-wrapper ${fullscreen ? "fullscreen" : ""}`}>

      <div className="chat-header">

        <div className="chat-title">
          AI Tutor
          <span className="lang-badge">{language}</span>
        </div>

        <div className="chat-controls">

          {!fullscreen && (
            <button
              onClick={() => setShowHistory(!showHistory)}
            >
              History
            </button>
          )}

          <button onClick={startNewChat}>
            New Chat
          </button>

          <button onClick={() => setFullscreen(!fullscreen)}>
            {fullscreen ? "Min" : "Full"}
          </button>

          <button onClick={() => setOpen(false)}>
            X
          </button>

        </div>

      </div>

      <div className="chat-body">

        {(fullscreen || showHistory) && (

          <div className="chat-history">

            <h4>Chat History</h4>

            {history.map(session => (

              <div
                key={session._id}
                className="history-item"
                onClick={() => loadChat(session)}
              >
                {session.messages?.[0]?.content.slice(0, 35) || "New Chat"}
              </div>
            ))}

          </div>

        )}

        <div className="chat-main">

          <div className="chat-box">

            {messages.map((msg, i) => (

              <div
                key={i}
                className={
                  msg.sender === "user"
                    ? "message user"
                    : "message bot"
                }
              >

                <ReactMarkdown>{msg.text}</ReactMarkdown>

              </div>

            ))}

            {loading && (
              <div className="message bot typing">
                Typing...
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          <div className="chat-input">

            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask programming question..."
            />

            <button onClick={sendMessage}>
              Send
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ChatBot;