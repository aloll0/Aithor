import React, {useContext} from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Main = () => {

const {
  onSent,
  recentPrompt,
  showResult,
  loading,
  resultData,
  input,
  setInput,
} = useContext(Context);

  return (
    <div className="main">
      <div className="nav">
        <p>NovaMind</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Dev</span>
              </p>
              <p>What can i help you today ?</p>
            </div>
            <div className="cards">
              <div
                className="card"
                onClick={() =>
                  onSent("What is the difference between Frontend and Backend?")
                }
              >
                <p>What is the difference between Frontend and Backend?</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div
                className="card"
                onClick={() =>
                  onSent("What is the difference between var, let, and const?")
                }
              >
                <p>What is the difference between var, let, and const?</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div
                className="card"
                onClick={() =>
                  onSent("What is React’s useEffect hook used for?")
                }
              >
                <p>What is React’s useEffect hook used for?</p>
                <img src={assets.code_icon} alt="" />
              </div>
              <div
                className="card"
                onClick={() =>
                  onSent(
                    "What is the difference between AI and Machine Learning?"
                  )
                }
              >
                <p>What is the difference between AI and Machine Learning?</p>
                <img src={assets.message_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <div
                  className="ai-response"
                  dangerouslySetInnerHTML={{ __html: resultData }}
                ></div>
              )}
            </div>
          </div>
        )}
        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              {input ? (
                <img
                  onClick={() => onSent(input)}
                  src={assets.send_icon}
                  alt=""
                />
              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            First ask me to upload a selfie. Generate an image based on my
            selfie of a highly realistic superhero photo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
