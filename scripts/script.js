// scripts/script.js

console.log("Running the script");

// Import CSS directly
import "../style/home.css";

// Import other JavaScript modules
import "./headerElement.js"; // Custom element definition
import { state } from "./state.script.js";
import { headerIntialize } from "./commonHeaderScript.js";
import { setTempMessage } from "../data/chatMessageTemp.js";
import Container from "quill/blots/container.js";

headerIntialize();

const greetings = document.querySelector(".js-greetings");
const homeButton = document.querySelector(".js-home-button");
const searchBox = document.querySelector(".js-search-text");
const notesButton = document.querySelector(".js-notes-button");

searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const userMessage = searchBox.value.trim();
    setTempMessage(userMessage);
    window.location.href = "/chat.html";
  }
});

homeButton.addEventListener("click", () => {
  window.location.href = "/home.html";
});

greetings.addEventListener("mouseover", () => {
  greetings.innerHTML = "Get off my face Idiot!";
});

greetings.addEventListener("mouseout", () => {
  greetings.innerHTML = "Hey I am X21";
});

// homeButton.addEventListener("mouseover", () => {
//   greetings.innerHTML = "Already at HOME, dumb piss!";
// });

notesButton.addEventListener("mouseover", () => {
  greetings.innerHTML = "You better work, lazy F***";
});

notesButton.addEventListener("mouseout", () => {
  greetings.innerHTML = "Hey I am X21";
});
