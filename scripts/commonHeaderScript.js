import { state } from "./state.script.js";

import {
  notesButtonClick,
  applyExpandButtonFunctionality,
  newNotesButtonClickBackend,
  loadNotesHTMLBackend,
  NotesSelectionBackend,
  newCollectionClickBackend,
} from "./sidepanel.script.js";

import { fetchCollectionTree } from "../Backend/requests.js";
import { initializeContextMenu } from "./menu.script.js";

export function headerIntialize() {
  const homeButton = document.querySelector(".js-home-button");
  const notesButton = document.querySelector(".js-notes-button");
  const newCollectionButton = document.querySelector(
    ".js-new-collection-button"
  );
  const newNoteButton = document.querySelector(".js-new-note");

  let sidePanelState = "Close";

  let expand = false;
  let eventAttached = false;

  notesButtonClick(notesButton, sidePanelState);

  async function initialize() {
    try {
      console.log("inside initialize");
      // Wait for the fetchCollectionTree to complete
      await fetchCollectionTree(state.user_id);

      // Now run the NotesSelectionBackend function
      NotesSelectionBackend(eventAttached);
      applyExpandButtonFunctionality();
    } catch (error) {
      console.error("Error initializing the application:", error);
    }
  }

  initialize();

  loadNotesHTMLBackend(state.user_id);

  newCollectionClickBackend("Name it", newCollectionButton);

  newNotesButtonClickBackend(
    "New Note Head",
    "New Note Body",
    null,
    newNoteButton
  );

  document
    .querySelector(".js-home-button")
    .addEventListener("click", function () {
      window.location.href = "home.html";
    });

  initializeContextMenu();
}
