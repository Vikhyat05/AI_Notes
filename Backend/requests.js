import { generateFolderHTML } from "../scripts/sidepanel.script.js";

export async function createNotes(
  title = null,
  sub_title = null,
  delta = null,
  collectionIds = null,
  created_by
) {
  try {
    console.log(collectionIds);
    const url = new URL("http://127.0.0.1:4000/api/createNotes"); // Adjust endpoint if needed

    // Create the request body as JSON
    const body = JSON.stringify({
      title: title,
      sub_title: sub_title,
      delta: delta,
      collectionIds: collectionIds,
      created_by: created_by,
    });

    // Send the POST request
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    });

    // Check for response status
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response
    const data = await response.json();
    console.log("Note created successfully:", data);

    return data;
  } catch (error) {
    throw new Error(`Could not create the Note: ${error}`);
  }
}

export async function createCollection(
  user_id,
  collection_name,
  parent_collection = null
) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/createCollection"); // Adjust endpoint if needed

    // Create the request body as JSON
    const body = JSON.stringify({
      created_by: user_id,
      collection_name: collection_name,
      parent_collection: parent_collection,
    });

    // Send the POST request
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    });

    // Check for response status
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response
    const data = await response.json();
    console.log("Collection created successfully:", data);

    return data;
  } catch (error) {
    throw new Error(`Could not create the collection: ${error}`);
  }
}

export async function fetchNotes(user_id, selected_note_id) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/fetchNotes");
    url.searchParams.append("user_id", user_id);
    url.searchParams.append("selected_note_id", selected_note_id);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return data.data[0];
  } catch (error) {
    throw new Error(`Could not fecth the parent Collection: ${error}`);
  }
}

export async function fetchCollectionTree(user_id) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/collectionTree");
    url.searchParams.append("user_id", user_id);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    // console.log("response", data.data);
    const html = generateFolderHTML(data.data);

    // console.log(html);
    document.querySelector(`.js-collection-container`).innerHTML = html;
  } catch (error) {
    throw new Error(`Could not fecth the parent Collection: ${error}`);
  }
}

export async function fetchCollectionNotes(user_id, collection_id) {
  try {
    console.log("inside fetch collection", collection_id);
    const url = new URL("http://127.0.0.1:4000/api/collectionNotes");
    url.searchParams.append("user_id", user_id);
    url.searchParams.append("collection_id", collection_id);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    // console.log("response", data.data);
    return data.data;
  } catch (error) {
    throw new Error(`Could not fecth the Notes: ${error}`);
  }
}

export async function updateNote(
  note_id,
  title = null,
  sub_title = null,
  delta = null,
  user_id
) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/updateNote"); // Adjust endpoint if needed

    // Create the request body as JSON
    const body = JSON.stringify({
      note_id: note_id,
      title: title,
      sub_title: sub_title,
      delta: delta,
      user_id: user_id,
    });

    // Send the POST request
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    });

    // Check for response status
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response
    const data = await response.json();
    console.log("Note updated successfully:", data);

    return data;
  } catch (error) {
    throw new Error(`Could not update the note: ${error}`);
  }
}
export async function updateCollection(
  collection_id,
  collection_name,
  user_id
) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/updateCollection"); // Adjust endpoint if needed

    // Create the request body as JSON
    const body = JSON.stringify({
      collection_id: collection_id,
      collection_name: collection_name,
      user_id: user_id,
    });

    // Send the POST request
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    });

    // Check for response status
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response
    const data = await response.json();
    console.log("Collection updated successfully:", data);

    if (data) {
      const update = true;
      console.log(update);
      return update;
    }
  } catch (error) {
    throw new Error(`Could not update the collection: ${error}`);
  }
}
export async function deleteCollection(collection_id, user_id) {
  try {
    const url = new URL("http://127.0.0.1:4000/api/deleteCollection"); // Adjust endpoint if needed

    // Create the request body as JSON
    const body = JSON.stringify({
      collection_id: collection_id,
      user_id: user_id,
    });

    // Send the POST request
    const response = await fetch(url, {
      method: "POST", // Change to DELETE if your API uses DELETE requests
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    });

    // Check for response status
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse the response
    const data = await response.json();
    console.log("Collection deleted successfully:", data);

    if (data) {
      const deleted = true;
      console.log(deleted);
      return deleted;
    }
  } catch (error) {
    throw new Error(`Could not delete the collection: ${error}`);
  }
}
