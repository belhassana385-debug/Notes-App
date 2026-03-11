document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("notetype");
    const addBtn = document.getElementById("AddNotes");
    const deleteAllBtn = document.getElementById("deleteAllNotes");
    const notesDiv = document.getElementById("Notes");
    const emptyMsg = notesDiv.querySelector("p");
    const charCount = document.getElementById("charCount");
    const MAX_CHARS = 200;

    input.addEventListener("input", () => {
        charCount.textContent = `${input.value.length}/${MAX_CHARS} characters`;
        if (input.value.length > MAX_CHARS) {
            input.value = input.value.slice(0, MAX_CHARS);
        }
    });

    addBtn.addEventListener("click", addNote);

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addNote();
    });

    deleteAllBtn.addEventListener("click", () => {
        const allNotes = notesDiv.querySelectorAll(".note");
        allNotes.forEach(note => note.remove());
        emptyMsg.style.display = "block";
        saveNotes();
    });

    loadNotes();

    function addNote() {
        const text = input.value.trim();
        if (!text) {
            alert("Please enter a note!");
            return;
        }

        emptyMsg.style.display = "none";
        createNoteElement(text);

        input.value = "";
        charCount.textContent = `0/${MAX_CHARS} characters`;

        saveNotes();
    }

    function createNoteElement(text) {
        const note = document.createElement("div");
        note.className = "note";

        const noteText = document.createElement("span");
        noteText.textContent = text;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "x";
        deleteBtn.className = "deleteNote";
        deleteBtn.addEventListener("click", () => {
            note.remove();
            if (notesDiv.querySelectorAll(".note").length === 0) {
                emptyMsg.style.display = "block";
            }
            saveNotes();
        });

        note.appendChild(noteText);
        note.appendChild(deleteBtn);
        notesDiv.appendChild(note);

        notesDiv.scrollTop = notesDiv.scrollHeight;
    }

    function saveNotes() {
        const notes = [];
        document.querySelectorAll(".note span").forEach(span => {
            notes.push(span.textContent);
        });
        localStorage.setItem("notes", JSON.stringify(notes));
    }

    function loadNotes() {
        const savedNotes = JSON.parse(localStorage.getItem("notes"));
        if (!savedNotes || savedNotes.length === 0) return;

        emptyMsg.style.display = "none";

        savedNotes.forEach(text => {
            createNoteElement(text);
        });
    }

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
        .then(() => console.log('Service Worker registered'))
        .catch(err => console.log('Service Worker registration failed', err));
    }
});
