const noteInput = document.getElementById("note-input");
const addNoteBtn = document.getElementById("add-note");
const savedNotesContainer = document.getElementById("saved-notes");


function showNotes() {
   let notes = JSON.parse(localStorage.getItem("notes")) || [];
   savedNotesContainer.innerHTML = "";

   notes.forEach((note, index) => {
      let noteDiv = document.createElement("div");
      noteDiv.classList.add("note-item");
      noteDiv.innerHTML = `
      <p>${note}</p>
      <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
       `;
       savedNotesContainer.appendChild(noteDiv);
   });
}

function addNote() {
   let noteText = noteInput.value.trim();
   if (noteText === "") return;

   let notes = JSON.parse(localStorage.getItem("notes")) || [];
   notes.push(noteText);

   localStorage.setItem("notes", JSON.stringify(notes));
   noteInput.value = "";
   showNotes();
}

function deleteNote(index) {
   let notes = JSON.parse(localStorage.getItem("notes")) || [];
   notes.splice(index, 1);
   localStorage.setItem("notes", JSON.stringify(notes));
   showNotes();
}


document.addEventListener("DOMContentLoaded", () => {
   showNotes();
   addNoteBtn.addEventListener('click', addNote);
});
