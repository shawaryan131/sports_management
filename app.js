import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";

async function displayAll() {
  await showSection("players", "players-container", ["name", "jersey"]);
  await showSection("matches", "matches-container", ["teamA", "teamB", "date"]);
  await showSection("stadiums", "stadiums-container", ["name", "location", "capacity"]);
}

async function showSection(collectionName, containerId, fields) {
  const container = document.getElementById(containerId);
  container.innerHTML = "<p>Loading...</p>";
  const q = query(collection(db, collectionName), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  container.innerHTML = "";
  snapshot.forEach((docSnap) => {
    const data = docSnap.data();
    const display = fields.map((f) => `<b>${f}</b>: ${data[f]}`).join(" | ");
    container.innerHTML += `<div class="card">${display}</div>`;
  });
}

displayAll();
