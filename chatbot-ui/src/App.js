import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {

  const chatEndRef = useRef(null);

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      sender: "bot",
      text:
`👋 Hi, I am RK AI — your Academic Assistant.

I help students quickly understand topics from lecture notes,
study material, and textbooks using AI-powered search.

Ask me questions like:
• What is an Operating System?
• Explain Deadlock in OS
• What is Machine Learning?

I will retrieve relevant academic content and explain it clearly.`
    }
  ]);

  const [typing, setTyping] = useState(false);


  /* AUTO SCROLL */

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [chat]);


  /* TYPE ANIMATION */

  const typeText = (text) => {

    let i = 0;
    let displayed = "";

    const interval = setInterval(() => {

      displayed += text[i];

      setChat(prev => {
        const updated = [...prev];
        updated[updated.length - 1].text = displayed;
        return updated;
      });

      i++;

      if (i >= text.length) clearInterval(interval);

    }, 10);

  };


  /* SEND MESSAGE */

  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMsg = { sender: "user", text: message };

    setChat(prev => [...prev, userMsg]);

    setTyping(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/chat",
        { question: message }
      );

      const botMsg = {
        sender: "bot",
        text: "",
        sources: response.data.sources
      };

      setChat(prev => [...prev, botMsg]);

      setTyping(false);

      typeText(response.data.answer);

    } catch {

      setChat(prev => [
        ...prev,
        { sender: "bot", text: "Server error bro 😅" }
      ]);

      setTyping(false);

    }

    setMessage("");

  };


  /* SHARE CHAT */

  const shareChat = () => {

    const text = chat.map(c => `${c.sender}: ${c.text}`).join("\n");

    navigator.clipboard.writeText(text);

    alert("Chat copied to clipboard!");

  };


  return (

    <div className="app">

      {/* HEADER */}

      <div className="header">

        <div className="logo">
          RK
        </div>

        <button className="shareBtn" onClick={shareChat}>
          Share
        </button>

      </div>


      {/* CHAT AREA */}

      <div className="chat-container">

        {chat.map((msg, i) => (

          <div
            key={i}
            className={msg.sender === "user" ? "message user" : "message bot"}
          >

            <ReactMarkdown>
              {msg.text}
            </ReactMarkdown>

             
          </div>

        ))}

        {typing && (

          <div className="message bot typing">

            <span></span>
            <span></span>
            <span></span>

          </div>

        )}

        {/* SCROLL ANCHOR */}

        <div ref={chatEndRef}></div>

      </div>


      {/* INPUT */}

      <div className="input-area">

        <input
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask RK AI..."
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>

  );

}

export default App;