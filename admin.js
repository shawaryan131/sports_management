import { db, auth } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";

// Elements
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const adminPanel = document.getElementById("admin-panel");
const authMsg = document.getElementById("auth-msg");

// --- Login ---
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    authMsg.textContent = "✅ Logged in";
  } catch (err) {
    authMsg.textContent = "❌ Login failed: " + err.message;
  }
});

logoutBtn.addEventListener("click", async () => await signOut(auth));

onAuthStateChanged(auth, (user) => {
  if (user) {
    adminPanel.style.display = "block";
    logoutBtn.style.display = "inline-block";
    loginBtn.style.display = "none";
    loadAllData();
  } else {
    adminPanel.style.display = "none";
    logoutBtn.style.display = "none";
    loginBtn.style.display = "inline-block";
  }
});

// --- Generic Add Function ---
async function addEntry(collectionName, data) {
  await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date().toISOString()
  });
}

// --- Players ---
document.getElementById("player-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await addEntry("players", {
    name: document.getElementById("p-name").value,
    jersey: document.getElementById("p-jersey").value
  });
  e.target.reset();
  loadAllData();
});

// --- Matches ---
document.getElementById("match-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await addEntry("matches", {
    teamA: document.getElementById("m-teamA").value,
    teamB: document.getElementById("m-teamB").value,
    date: document.getElementById("m-date").value
  });
  e.target.reset();
  loadAllData();
});

// --- Stadiums ---
document.getElementById("stadium-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await addEntry("stadiums", {
    name: document.getElementById("s-name").value,
    location: document.getElementById("s-location").value,
    capacity: document.getElementById("s-capacity").value
  });
  e.target.reset();
  loadAllData();
});

// --- Load All Data ---
async function loadAllData() {
  await renderList("players", "players-list", ["name", "jersey"]);
  await renderList("matches", "matches-list", ["teamA", "teamB", "date"]);
  await renderList("stadiums", "stadiums-list", ["name", "location", "capacity"]);
}

// --- Render Helper ---
async function renderList(collectionName, elementId, fields) {
  const container = document.getElementById(elementId);
  container.innerHTML = "";
  const q = query(collection(db, collectionName), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  snapshot.forEach((docSnap) => {
    const data = docSnap.data();
    const display = fields.map((f) => `${f}: ${data[f]}`).join(" | ");
    container.innerHTML += `
      <div class="card">
        <p>${display}</p>
        <button onclick="deleteItem('${collectionName}','${docSnap.id}')">🗑</button>
      </div>`;
  });
}

// --- Delete Function ---
window.deleteItem = async (col, id) => {
  await deleteDoc(doc(db, col, id));
  loadAllData();
};
