export function setTempMessage(userInput) {
  let message = userInput;

  localStorage.setItem("tempMessage", JSON.stringify(message));
}
