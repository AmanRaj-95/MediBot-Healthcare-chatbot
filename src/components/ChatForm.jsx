import React, { useRef } from 'react';

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
  const inputRef = useRef();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = "";

    // Add user's message
    const newHistory = [...chatHistory, { role: "user", text: userMessage }];

    // Add bot's temporary thinking response
    const updatedHistory = [...newHistory, { role: "model", text: "Thinking..." }];
    setChatHistory(updatedHistory);

    // Call response generator
    generateBotResponse(updatedHistory);
  };

  return (
    <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Message..."
        className="message-input"
        required
      />
      <button className="material-symbols-rounded">arrow_upward</button>
    </form>
  );
};

export default ChatForm;


