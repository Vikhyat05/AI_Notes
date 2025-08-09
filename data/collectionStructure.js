export let subCollection;
export let parentCollection;
export let notesList;

loadFromStorage();
export function loadFromStorage() {
  subCollection = JSON.parse(localStorage.getItem("subCollection")) || [
    {
      id: "ca4c240d-2f37-452d-b902-89b5f92e4f80",
      name: "Nested Collection 1.1",
      parentId: "bd5a9021-2c98-4e65-8666-2b60129933e7",
    },
    {
      id: "f9f82924-b204-4759-9a72-b2d7a5fcefbc",
      name: "Nested Collection 1.2",
      parentId: "bd5a9021-2c98-4e65-8666-2b60129933e7",
    },
  ];

  parentCollection = JSON.parse(localStorage.getItem("parentCollection")) || [
    {
      id: "bd5a9021-2c98-4e65-8666-2b60129933e7",
      name: "Collection 1",
      parentId: null,
    },
    {
      id: "a246cb74-d10b-462b-b80f-ace5b5bda387",
      name: "Collection 2",
      parentId: null,
    },
    {
      id: "112eeb1a-27c2-4845-91cf-01003d621870",
      name: "Collection 3",
      parentId: null,
    },
  ];
  notesList = JSON.parse(localStorage.getItem("notesList")) || [
    {
      id: "10",
      notesTitle: "Notes Title JS vala",
      notesContent: "Here is the content of the note which will be displayed",
      delta: "",
      folderIds: ["bd5a9021-2c98-4e65-8666-2b60129933e7"],
    },
    {
      id: "11",
      notesTitle: "Notes Title JS vala",
      notesContent: "Here is the content of the note which will be displayed",
      delta: "",
      folderIds: ["bd5a9021-2c98-4e65-8666-2b60129933e7"],
    },
    {
      id: "12",
      notesTitle: "Notes Title JS vala",
      notesContent: "Here is the content of the note which will be displayed",
      delta: "",
      folderIds: [
        "bd5a9021-2c98-4e65-8666-2b60129933e7",
        "ca4c240d-2f37-452d-b902-89b5f92e4f80",
      ],
    },
  ];
}

export function saveSubCollection(subCollection) {
  localStorage.setItem("subCollection", JSON.stringify(subCollection));
}

export function saveParentCollection(parentCollection) {
  localStorage.setItem("parentCollection", JSON.stringify(parentCollection));
}

export function saveNotesList(notesList) {
  localStorage.setItem("notesList", JSON.stringify(notesList));
}

export function saveNoteContent(editorId, delta, notesTitle, notesContent) {
  // Find the note with the given editorId
  const noteIndex = notesList.findIndex((note) => note.id === editorId);

  if (noteIndex !== -1) {
    // Update the title and content of the found note
    notesList[noteIndex].delta = delta;
    notesList[noteIndex].notesTitle = notesTitle;
    notesList[noteIndex].notesContent = notesContent;

    // Save the updated notesList back to local storage
    saveNotesList(notesList);
  } else {
    console.error("Note with the given ID not found");
  }
}
