// Import CSS files
import "../style/home.css";
import "../style/editor.css";
import "quill/dist/quill.snow.css";
import "highlight.js/styles/atom-one-dark.css";
// import "quilljs-markdown/dist/quilljs-markdown-common-style.css";

// Import JavaScript modules
import hljs from "highlight.js";
// window.hljs = hljs; // Make hljs available globally

import Quill from "quill";
import QuillMarkdown from "quilljs-markdown";
import { headerIntialize } from "./commonHeaderScript.js";
import { notesList, saveNoteContent } from "../data/collectionStructure.js";
import "./headerElement.js"; // Ensure the custom element is registered

import { fetchNotes, updateNote } from "../Backend/requests.js";
import { state } from "./state.script.js";

// Initialize header
headerIntialize();

const editor = document.querySelector(".js-editor");
const toolbar = document.querySelector(".js-toolbar");

document.addEventListener("DOMContentLoaded", () => {
  const quill = new Quill(editor, {
    modules: {
      toolbar: toolbar,
      syntax: { hljs },
    },
    // placeholder: "You gonna write something or not!",
    theme: "snow",
  });

  // The rest of your initialization code remains the same...

  // Override the default image sanitization
  const Image = Quill.import("formats/image");
  Image.sanitize = function (url) {
    return url; // No sanitization, use the URL as-is
  };

  quill.root.addEventListener(
    "paste",
    (event) => {
      handlePaste(event, quill);
    },
    true
  );

  new QuillMarkdown(quill, {
    // Optional configuration
  });

  const url = window.location.href;
  const urlObj = new URL(url);
  const editorId = urlObj.searchParams.get("id");

  // Fetch notes from supabase based on notes id and then set its delta

  async function loadNotesContent(editorId) {
    const noteObj = await fetchNotes(state.user_id, editorId);
    if (noteObj) {
      const delta_cont = JSON.parse(noteObj.delta);
      quill.setContents(delta_cont);
    }
  }
  loadNotesContent(editorId);

  // const currentNote = notesList.find((note) => note.id === editorId);

  // if (currentNote) {
  //   quill.setContents(currentNote.delta);
  // }

  quill.on("text-change", function (delta, oldDelta, source) {
    handleEditorChange(editorId, quill);
  });
});

function handlePaste(evt, quill) {
  let clipboard = evt.clipboardData || window.clipboardData;

  if (clipboard && (clipboard.items || clipboard.files)) {
    let items = clipboard.items || clipboard.files;
    const IMAGE_MIME_REGEX = /^image\/(jpe?g|gif|png|svg|webp)$/i;

    for (let i = 0; i < items.length; i++) {
      if (IMAGE_MIME_REGEX.test(items[i].type)) {
        evt.preventDefault();

        let file = items[i].getAsFile ? items[i].getAsFile() : items[i];
        const imageUrl = URL.createObjectURL(file);
        const range = quill.getSelection();
        quill.insertEmbed(range.index, "image", imageUrl, "user");
      }
    }
  }
}

// Object to keep track of timeouts for each editor by ID
let autosaveTimeouts = {};

// Function to trigger autosave
async function autosaveContent(editorId, quill) {
  const Delta = quill.getContents(); // Extracts the content as a Delta object
  const notesDelta = JSON.stringify(Delta);
  const text = quill.getText();
  const notesTitle = text.split("\n")[0];
  let notesContent = text.replace(/[\n\s]+/g, " ");
  notesContent = notesContent.replace(notesTitle, "").trim();
  console.log(editorId, state.user_id);
  await updateNote(
    editorId,
    notesTitle,
    notesContent,
    notesDelta,
    state.user_id
  );
  // saveNoteContent(editorId, notesDelta, notesTitle, notesContent);
  console.log(`Autosaving content for editor ID: ${editorId}`);
}

// Function to handle changes in the editor
function handleEditorChange(editorId, quill) {
  // Clear any existing timeout for this editor
  if (autosaveTimeouts[editorId]) {
    clearTimeout(autosaveTimeouts[editorId]);
  }

  // Set a new timeout to autosave after 1 second
  autosaveTimeouts[editorId] = setTimeout(() => {
    autosaveContent(editorId, quill);
  }, 1000);
}
