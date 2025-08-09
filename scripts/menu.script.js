import {
  deleteCollection,
  fetchCollectionNotes,
  fetchCollectionTree,
  updateCollection,
} from "../Backend/requests";
import { headerIntialize } from "./commonHeaderScript";
// import { initialize } from "./commonHeaderScript";
import { state } from "./state.script";

let selectedItem = null; // Track the selected item
const contextMenu = document.getElementById("contextMenu");
let selectedCollectionId = null;

// Function to initialize the context menu
export function initializeContextMenu() {
  // Handle right-click on notes or collections
  document.addEventListener("contextmenu", (event) => {
    const target = event.target;
    if (
      target.classList.contains("nested-collection-title") ||
      target.classList.contains("collection-title")
    ) {
      selectedCollectionId = target.getAttribute("data-note-id");
      showContextMenu(event, target);
    } else {
      hideContextMenu();
    }
  });

  // Hide the context menu on any click outside
  document.addEventListener("click", hideContextMenu);

  // Rename button functionality (In-Place Editing)
  document.getElementById("rename").addEventListener("click", renameItem);

  // Delete button functionality
  document.getElementById("delete").addEventListener("click", deleteItem);
}

// Show the context menu
function showContextMenu(event, item) {
  event.preventDefault(); // Prevent default right-click menu
  selectedItem = item; // Store the selected item

  // Position the context menu
  contextMenu.style.top = `${event.pageY}px`;
  contextMenu.style.left = `${event.pageX}px`;
  contextMenu.style.display = "block";
}

// Hide the context menu
function hideContextMenu() {
  contextMenu.style.display = "none";
}

function renameItem() {
  console.log(selectedCollectionId);
  if (selectedItem) {
    const originalText = selectedItem.innerText;
    selectedItem.innerHTML = `<input type="text" class="rename-input" value="${originalText}" />`;

    const inputField = selectedItem.querySelector(".rename-input");
    inputField.focus();

    let renamed = false; // Flag to ensure the rename logic runs only once

    // Handle Enter key press to save the new name
    inputField.addEventListener("keydown", async (event) => {
      if (event.key === "Enter" && !renamed) {
        const newName = inputField.value.trim();

        const update = await updateCollection(
          selectedCollectionId,
          newName,
          state.user_id
        );

        if (!update) {
          console.log("Collection not updated");
        }
        renamed = true; // Set flag to true to prevent duplicate events

        if (newName) {
          selectedItem.innerHTML = newName;
          console.log(`Renamed item to: ${newName}`);
        } else {
          selectedItem.innerHTML = originalText; // Restore original name if empty
        }
      }
    });

    // Handle blur event to save or restore the original name
    inputField.addEventListener("blur", () => {
      if (!renamed) {
        // Only run if not already renamed via Enter key
        const newName = inputField.value.trim();
        if (newName) {
          selectedItem.innerHTML = newName;
          console.log(`Renamed item to: ${newName}`);
        } else {
          selectedItem.innerHTML = originalText;
        }
        renamed = true; // Ensure no further renaming logic runs
      }
    });
  }
  hideContextMenu(); // Hide the context menu after clicking Rename
}

// Delete item functionality
async function deleteItem() {
  //   if (selectedItem && confirm("Are you sure you want to delete this item?")) {
  //     console.log(
  //       `Deleting item with ID: ${selectedItem.getAttribute("data-id")}`
  //     );
  //     selectedItem.remove(); // Remove the item from the DOM
  //   }

  hideContextMenu();
  await deleteCollection(selectedCollectionId, state.user_id);
  headerIntialize();
  //   await fetchCollectionTree(state.user_id);
  //   await initialize();
}
