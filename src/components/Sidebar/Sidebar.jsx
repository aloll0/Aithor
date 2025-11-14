import React, { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);

  const {
    onSent,
    prevPrompts,
    history,
    setRecentPrompt,
    setResultData,
    setShowResult,
    newChat,
    activePrompt,
    setActivePrompt, 
  } = useContext(Context);

  const loadPrompt = (prompt) => {
    setActivePrompt(prompt);

    const saved = history.find((h) => h.prompt === prompt);

    if (saved) {
      setRecentPrompt(prompt);
      setResultData(saved.response);
      setShowResult(true);
      return;
    }

    onSent(prompt);
  };

  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={() => setExtended((p) => !p)}
          className="menu"
          src={assets.menu_icon}
        />

        <div onClick={() => newChat()} className="new-chat">
          <img src={assets.plus_icon} />
          {extended && <p>New Chat</p>}
        </div>

        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>

            {prevPrompts.map((item, i) => (
              <div
                key={i}
                onClick={() => loadPrompt(item)}
                className={`recent-entry ${
                  activePrompt === item ? "active" : ""
                }`}
              >
                <img src={assets.message_icon} />
                <p>{item.slice(0, 18)} ...</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended && <p>Activity</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
