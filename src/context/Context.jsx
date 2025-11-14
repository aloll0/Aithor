import { createContext, useState } from "react";
import { askGemini } from "../config/Gemini.js";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const [history, setHistory] = useState([]);

  const [activePrompt, setActivePrompt] = useState(null);

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setActivePrompt(null);
  };

  const onSent = async (prompt) => {
    setLoading(true);
    setShowResult(true);

    let finalPrompt = prompt !== undefined ? prompt : input;

    if (activePrompt === finalPrompt) {
      // do nothing
    } else {
      setPrompts((prev) => [...prev, finalPrompt]);
      setActivePrompt(finalPrompt);
    }

    setRecentPrompt(finalPrompt);

    const response = await askGemini(finalPrompt);

   

    setResultData("");

    let responseArray = response.split("**");
    let newResponse = "";

    for (let i = 0; i < responseArray.length; i++) {
      if (i % 2 === 1) newResponse += "<b>" + responseArray[i] + "</b>";
      else newResponse += responseArray[i];
    }

    let newResponse2 = newResponse.split("*").join("<br>");
    let newResponseArray = newResponse2.split(" ");

    for (let i = 0; i < newResponseArray.length; i++) {
      delayPara(i, newResponseArray[i] + " ");
    }

    setHistory((prev) => [
      ...prev,
      {
        prompt: finalPrompt,
        response: newResponse2,
      },
    ]);

    setLoading(false);
    setInput("");

    return response;
  };

  const ContextValue = {
    prevPrompts,
    setPrompts,
    onSent,
    recentPrompt,
    setRecentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    history,
    setResultData,
    setShowResult,
    newChat,
    activePrompt,
    setActivePrompt,
  };

  return (
    <Context.Provider value={ContextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
