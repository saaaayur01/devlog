const form = document.getElementById("entry-form");
const textInput = document.getElementById("entry-text");
const list = document.getElementById("entry-list");

// The data: an array of entry objects
let entries = [];

// Draw the data onto the page
function render() {
  list.innerHTML = ""; // clear the old list

  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No entries yet. Add your first one above!";
    empty.className = "empty";
    list.appendChild(empty);
    return;
  }

  entries.forEach((entry) => {
    const li = document.createElement("li");

    const date = document.createElement("span");
    date.className = "entry-date";
    date.textContent = entry.date;

    const text = document.createElement("p");
    text.className = "entry-text";
    text.textContent = entry.text;

    li.appendChild(date);
    li.appendChild(text);
    list.appendChild(li);
  });
}

function addEntry(text) {
  const entry = {
    id: Date.now(), // a unique number (milliseconds since 1970)
    text: text,
    date: new Date().toLocaleDateString(),
  };
  entries.unshift(entry); // put newest first
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = textInput.value.trim();
  if (text === "") return;

  addEntry(text);
  textInput.value = "";
  textInput.focus(); // put the cursor back in the box
});

render(); // draw once when the page loads