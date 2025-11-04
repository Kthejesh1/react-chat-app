import React, { useState, useEffect } from 'react';
import './Chat.css';

const ChatComponent = (props) => {
  const [chats, setChats] = useState([]);
  const [currentMsg, setCurrentMsg] = useState('');

  const handleMsgSend = () => {
    if (currentMsg) {
      setChats((prevChats) => {
        return [...prevChats, currentMsg];
      });
      setCurrentMsg('');
    }
  };

  useEffect(() => {
    console.log({ chats, currentMsg });
  }, [chats, currentMsg]);

  return (
    <div className="chat-container">
      {chats.map((chat) => {
        return <div className="chat-msg">{chat}</div>;
      })}
      <div className="input-text-box">
        <input
          type="textarea"
          placeholder="Enter message..."
          value={currentMsg}
          onChange={(e) => setCurrentMsg(e.target.value)}
        />
        <button onClick={handleMsgSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatComponent;
