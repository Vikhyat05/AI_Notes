// npm install marked

// scripts/chat.script.js

// Import CSS files
import "../style/home.css";
import "../style/chat.css";

// Import JS modules
import "./headerElement.js"; // Ensure custom element is registered
import { headerIntialize } from "./commonHeaderScript.js";
import { marked } from "marked";

// Initialize header
headerIntialize();

let isAiResponding = false; // Flag to check if AI is responding

const userInputField = document.querySelector(".js-user-input");
const chatBox = document.querySelector(".js-chat-box");
const sendButton = document.querySelector(".js-send-button");

const initialMessage = JSON.parse(localStorage.getItem("tempMessage"));

if (initialMessage) {
  sendMessage(initialMessage);
  localStorage.removeItem("tempMessage");
}

userInputField.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !isAiResponding) {
    // Only allow if AI is not responding
    sendMessage();
  }
});

sendButton.addEventListener("click", () => {
  if (!isAiResponding) {
    sendMessage();
  }
});

function sendMessage(userMessage) {
  const message = userMessage || userInputField.value;
  if (message.trim() !== "") {
    const userMsgElement = document.createElement("div");
    userMsgElement.classList.add("message", "user-message");
    userMsgElement.innerText = message;
    chatBox.appendChild(userMsgElement);

    // Scroll to the bottom
    chatBox.scrollTop = chatBox.scrollHeight;

    // Clear the input field
    userInputField.value = "";

    isAiResponding = true; // Set to true when starting AI response
    aiResponse(message);
  }
}

async function aiResponse(userMessage) {
  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userMessage }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let output = "";

    const aiMsgElement = document.createElement("div");
    aiMsgElement.classList.add("message", "ai-message");
    chatBox.appendChild(aiMsgElement);

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      output += decoder.decode(value, { stream: true });
      aiMsgElement.innerHTML = marked.parse(output);

      // Scroll to the bottom
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  } catch (error) {
    console.error("Error with AI response:", error);
  } finally {
    isAiResponding = false; // Reset the flag when AI is done
  }
}
