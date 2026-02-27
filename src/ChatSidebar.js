import React, { useState, useRef, useEffect } from "react";
import "./ChatSidebar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot } from "@fortawesome/free-solid-svg-icons";

const API_KEY = process.env.REACT_APP_OPENROUTER_KEY;

export default function ChatSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleSidebar = () => setIsOpen(!isOpen);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Extract page content dynamically
  const getPageContent = () => {
    const mainDiv = document.getElementById("mainContent");
    if (!mainDiv) return "";
    return mainDiv.innerText.replace(/\s+/g, " ").trim();
  };

  const askOpenRouter = async (pageContent, userQuestion) => {
    const prompt = `
Answer the user's question using strictly the context provided below.
If the answer is not found in the context, say "Answer not found in the provided page."

Context:
${pageContent}

Question:
${userQuestion}
`;

    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
            "HTTP-Referer": window.location.origin,
            "X-Title": "Chat With Page Project"
          },
          body: JSON.stringify({
            model: "openrouter/auto",
            messages: [{ role: "user", content: prompt }]
          })
        }
      );

      if (!response.ok) {
        return "I'm having trouble connecting right now. Please try again.";
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || "No response received.";

    } catch (error) {
      return "I'm having trouble connecting right now. Please try again.";
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    const pageContent = getPageContent();
    const answer = await askOpenRouter(pageContent, input);

    const aiMessage = { role: "ai", text: answer };
    setMessages(prev => [...prev, aiMessage]);

    setLoading(false);
    setInput("");
  };

  return (
    <>
      <button className="chat-button" onClick={toggleSidebar}>
        <FontAwesomeIcon icon={faRobot} size="lg" />
      </button>

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="header">
          <h3>Page Assistant</h3>
          <button onClick={toggleSidebar}>×</button>
        </div>

        <div className="messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={msg.role === "user" ? "user-msg" : "ai-msg"}
            >
              {msg.text}
            </div>
          ))}

          {loading && <div className="ai-msg typing">Thinking...</div>}

          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <input
            type="text"
            value={input}
            placeholder="Ask about this page..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </>
  );
}