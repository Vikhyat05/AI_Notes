import { state } from "./state.script.js";

import {
  saveNotesList,
  saveParentCollection,
  saveSubCollection,
} from "../data/collectionStructure.js";
import {
  fetchCollectionNotes,
  createCollection,
  createNotes,
} from "../Backend/requests.js";

export function generateFolderHTML(folders, isNested = false) {
  let html = "";

  folders.forEach((collection) => {
    const containerClass = isNested
      ? "nested-collection js-nested-collection js-universal-notes"
      : "collection-notes js-notes js-universal-notes";

    const titleClass = isNested
      ? "nested-collection-title"
      : "collection-title";

    html += `
      <div class="${containerClass}" data-note-id="${collection.id}">
        <button class="expand-btn" data-note-id="${
          collection.id
        }">&#9662;</button>
        <p class="${titleClass}" data-note-id="${collection.id}">${
      collection.collection_name
    }</p>
      </div>
      <div class="nested-collections js-nested-collection" data-parent-collection-id="${
        collection.id
      }">
        ${
          collection.children && collection.children.length > 0
            ? generateFolderHTML(collection.children, true) // Pass 'true' to mark as nested
            : ""
        }
      </div>
    `;
  });

  return html;
}

export function loadParentCollectionHTMLBackend(parentCollection) {
  document.querySelector(`.js-collection-container`).innerHTML =
    parentCollectionHTMLBackend(parentCollection);
}
export function notesButtonClick(notesButton, sidePanelState) {
  notesButton.addEventListener("click", () => {
    if (sidePanelState === "Close") {
      const sidePanel = document.querySelector(".side-panel");
      const secondSidePanel = document.querySelector(".second-side-panel");
      sidePanel.classList.add("open");
      secondSidePanel.classList.add("open");
      sidePanelState = "Open";
    } else {
      const sidePanel = document.querySelector(".side-panel");
      const secondSidePanel = document.querySelector(".second-side-panel");
      sidePanel.classList.remove("open");
      secondSidePanel.classList.remove("open");
      sidePanelState = "Close";
      document.querySelectorAll(".js-notes").forEach((el) => {
        el.classList.remove("selected");
      });
    }
  });
}

export function NotesSelectionBackend() {
  console.log("Inside note selection function");

  // Attach a single event listener to the parent container
  const container = document.querySelector(".js-collection-container");

  if (container) {
    container.addEventListener("click", (event) => {
      const noteElement = event.target.closest(".js-universal-notes");
      if (noteElement) {
        handleNoteClickBackend(noteElement); // Handle the note click
      }
    });
  }

  // Global listener to detect clicks outside of notes and clear selection
  document.addEventListener("click", (event) => {
    // console.log(state.selectedNote);
    if (
      !event.target.closest(".js-universal-notes") &&
      !event.target.closest(".js-new-collection-button") &&
      !event.target.closest(".js-new-note") &&
      !event.target.closest(".js-new-collection-button")
    ) {
      clearSelectedNote(); // Clear the selected state
      console.log(state.selectedNote);
      // loadNotesHTMLBackend(state.user_id, state.selectedNote);
    }
  });
}

// Helper function to clear the selected state
function clearSelectedNote() {
  // console.log("Clearinfg the state");
  document.querySelectorAll(".js-universal-notes").forEach((el) => {
    el.classList.remove("selected");
  });
  state.selectedNote = null;
}

export function handleNoteClickBackend(note) {
  // If a previous note was selected, remove the 'selected' class
  if (state.selectedNote) {
    const previousSelected = document.querySelector(
      `.js-universal-notes[data-note-id="${state.selectedNote}"]`
    );
    if (previousSelected) {
      previousSelected.classList.remove("selected");
    }
  }

  // Update the state with the newly selected note ID
  state.selectedNote = note.dataset.noteId;
  // console.log(state.selectedNote);

  // Add the 'selected' class to the newly clicked note
  note.classList.add("selected");

  // Load the notes for the selected note
  loadNotesHTMLBackend(state.user_id, state.selectedNote);
}

function applySubCollectionEventListeners(
  parentElement,
  subCollection,
  notesList
) {
  parentElement.querySelectorAll(".js-universal-notes").forEach((item) => {
    item.addEventListener("click", (event) => {
      event.stopPropagation();
      // console.log("applySubCollectionEventListeners subcollection data",subCollection)
      handleNoteClick(item, subCollection, notesList); // Reuse the same logic as NotesSelectionTest
    });
  });
}

export function applyExpandButtonFunctionality(parentCollectionId, expand) {
  // If a parentCollectionId is provided, target only new buttons within that parent collection
  const selector = parentCollectionId
    ? `.js-nested-collection[data-parent-collection-id="${parentCollectionId}"] .expand-btn`
    : ".expand-btn";

  // console.log(selector);
  const expandButtons = document.querySelectorAll(selector);

  expandButtons.forEach((button) => {
    if (!button.hasAttribute("data-event-attached")) {
      button.addEventListener("click", () => {
        console.log("Button Clicked");
        // console.log(expand);
        const nestedCollections = button.parentElement.nextElementSibling;

        if (
          nestedCollections.scrollHeight !== 0 &&
          (nestedCollections.style.maxHeight === "0px" ||
            nestedCollections.style.maxHeight === "")
        ) {
          nestedCollections.style.maxHeight =
            nestedCollections.scrollHeight + "px";

          let additionalHeight = parseInt(nestedCollections.style.maxHeight);

          let currentElement = button.parentElement.parentElement;

          nestedCollections.style.paddingTop = "10px";
          nestedCollections.style.paddingBottom = "10px";

          while (!Number.isNaN(parseInt(currentElement.style.maxHeight))) {
            let currentMaxHeight = parseInt(currentElement.style.maxHeight);

            currentElement.style.maxHeight =
              currentMaxHeight + additionalHeight + "px";

            currentElement = currentElement.parentElement;
          }

          button.innerHTML = "&#9652;"; // Change arrow direction
          expand = true;
        } else {
          if (
            nestedCollections.style.maxHeight === "0px" ||
            nestedCollections.style.maxHeight === ""
          ) {
            nestedCollections.style.maxHeight = "10px";
            nestedCollections.style.paddingTop = "10px";
            nestedCollections.style.paddingBottom = "10px";

            let additionalHeight = parseInt(nestedCollections.style.maxHeight);

            let currentElement = button.parentElement.parentElement;

            while (!Number.isNaN(parseInt(currentElement.style.maxHeight))) {
              let currentMaxHeight = parseInt(currentElement.style.maxHeight);

              currentElement.style.maxHeight =
                currentMaxHeight + additionalHeight + "px";

              currentElement = currentElement.parentElement;
            }

            button.innerHTML = "&#9652;"; // Change arrow direction
          } else {
            nestedCollections.style.maxHeight = "0px";
            nestedCollections.style.paddingTop = "0";
            nestedCollections.style.paddingBottom = "0";
            button.innerHTML = "&#9662;"; // Change arrow direction back
            expand = false;
          }
        }

        // Mark that the event listener has been attached to avoid duplicates
        // button.setAttribute("data-event-attached", "true");
      });
      // Mark that the event listener has been attached to avoid duplicates
      button.setAttribute("data-event-attached", "true");
    }
  });
}

export function idArray(note, subCollection) {
  if (note === null) {
    state.collectionArray = ["untagged"];
  } else {
    let selectedCollection = note.dataset.noteId;
    console.log("This is collection id selectedCollection", selectedCollection);
    state.collectionArray = [selectedCollection];
    let flag = true;

    while (flag) {
      let found = false;

      for (let index = 0; index < subCollection.length; index++) {
        // console.log(subCollection.length);
        const element = subCollection[index];

        if (element.id === selectedCollection) {
          if (element.parentId === null) {
            flag = false; // Stop the while loop if we reach the root element
          } else {
            state.collectionArray.push(element.parentId);
            selectedCollection = element.parentId; // Update the selectedCollection to the parentId
          }
          found = true;
          break; // Exit the for loop to restart the while loop with the new selectedCollection
        }
      }

      if (!found) {
        flag = false; // If no matching element is found, stop the while loop
      }
    }
    // console.log(collectionArray);
  }
}

export function newCollectionClickBackend(
  collection_name,
  newCollectionButton
) {
  // console.log("Selected Parent Collection is", parent_collection);
  newCollectionButton.addEventListener("click", async () => {
    try {
      console.log(state.selectedNote, state.selectedNote);

      let response = await createCollection(
        state.user_id,
        collection_name,
        state.selectedNote
      );

      console.log(response);
      let newCollection = response.data[0]; // Assuming `data` contains the new collection object

      const newCollectionHTML = generateFolderHTML(
        [newCollection],
        state.selectedNote !== null
      );

      let parentElement;

      if (state.selectedNote) {
        parentElement = document.querySelector(
          `.nested-collections[data-parent-collection-id="${state.selectedNote}"]`
        );

        if (!parentElement) {
          console.error(
            `Parent collection with ID ${state.selectedNote} not found.`
          );
          return;
        }
      } else {
        parentElement = document.querySelector(".js-collection-container");

        if (!parentElement) {
          console.error("Root collection container not found.");
          return;
        }
      }

      // Append the new collection's HTML to the appropriate container
      // parentElement.innerHTML += newCollectionHTML;
      parentElement.insertAdjacentHTML("beforeend", newCollectionHTML);

      applyExpandButtonFunctionality();
      // applyExpandButtonFunctionality(newCollection.id);
    } catch (error) {
      console.error("Error creating or inserting new collection:", error);
    }
  });
}

export function newNotesButtonClickBackend(
  title,
  sub_title,
  delta,
  newNoteButton
) {
  newNoteButton.addEventListener("click", async () => {
    try {
      console.log(state.selectedNote);

      await createNotes(
        title,
        sub_title,
        delta,
        state.selectedNote,
        state.user_id
      );

      loadNotesHTMLBackend(state.user_id, state.selectedNote);
    } catch (error) {
      console.error("Error creating or inserting new note:", error);
    }
  });
}

export async function loadNotesHTMLBackend(user_id, collection_id) {
  if (collection_id) {
    console.log("fetching notes");
    const notes_data = await fetchCollectionNotes(user_id, collection_id);

    document.querySelector(".js-notes-container").innerHTML =
      notesHTML(notes_data);
  } else {
    console.log("fetching notes");
    const notes_data = await fetchCollectionNotes(user_id, null);
    console.log("notes data with id null", notes_data);
    document.querySelector(".js-notes-container").innerHTML =
      notesHTML(notes_data);
  }
}

export function parentCollectionHTMLBackend(parentCollection) {
  let parentCollectionHTML = "";

  parentCollection.forEach((collection) => {
    parentCollectionHTML += `
        <div class="collection-notes js-notes js-universal-notes" data-note-id="${collection.id}">
            <button 
                class="expand-btn" 
                data-note-id="${collection.id}">
                &#9662;
            </button>
            <p class="collection-title">${collection.collection_name} </p>
            
        </div>

        <div
            class="nested-collections js-nested-collection" data-parent-collection-id="${collection.id}">
            
        </div>

        `;
  });

  return parentCollectionHTML;
}

export function subCollectionHTML(subCollection, parentId) {
  let subCollectionHtml = "";

  subCollection.forEach((collection) => {
    if (String(collection.parentId) === parentId) {
      subCollectionHtml += `

        
            <div 
                class="nested-collection js-nested-collection js-universal-notes" 
                data-note-id="${collection.id}">
                <button 
                    class="expand-btn" 
                    data-note-id="${collection.id}">
                    &#9662;
                </button>
                <p class="nested-collection-title">
                    ${collection.name}
                </p>
            </div>

            <div
                class="nested-collections js-nested-collection" data-parent-collection-id="${collection.id}">
                
            </div>

        `;
    }
  });

  return subCollectionHtml;
}

// SECOND SIDE PANEL

export function notesHTML(notesCollection) {
  if (notesCollection === null) {
    // console.log("empty note list");
    return "";
  }
  let notesListHTML = "";

  notesCollection.forEach((note) => {
    notesListHTML += `
        <div class="notes">
            <a href="editor.html?id=${note.id}" class="note-link">
                <p class="note-title">${note.title}</p>
                <p class="note-content">${note.sub_title}</p>
            </a>
        </div>
        `;
  });

  return notesListHTML;
}
