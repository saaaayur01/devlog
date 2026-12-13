const form = document.getElementById("entry-form");
const textInput = document.getElementById("entry-text");
const list = document.getElementById("entry-list");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const text = textInput.value.trim();
  if (text === "") return;

  console.log("New entry:", text);
  textInput.value = ""; // clear the box
});