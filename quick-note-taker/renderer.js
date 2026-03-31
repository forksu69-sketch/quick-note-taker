const textarea = document.getElementById("note");
const saveBtn = document.getElementById("save");

// Load saved note
textarea.value = window.api.getNote();

// Save note
saveBtn.addEventListener("click", () => {
  window.api.saveNote(textarea.value);
});