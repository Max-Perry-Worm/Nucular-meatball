
// CODED BY MAXPERRY@WORMSTUDIOS.ORG

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase,
  ref,
  get,
  child
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Initialize global config immediately
window.NM_CONFIG = {
  owner: "Max-Perry-Worm",
  repo: "Nucular-meatball",
  branch: "main",
  token: null
};

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "meatball-2d006.firebaseapp.com",
  projectId: "meatball-2d006",
  storageBucket: "meatball-2d006.firebasestorage.app",
  messagingSenderId: "807804795007",
  appId: "1:807804795007:web:e0e45012f6ca7b42aa674a",
  measurementId: "G-BPZ02D3PWP"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.NM_CONFIG_READY = (async () => {
  try {
    const snapshot = await get(child(ref(db), "secrets/token"));

    if (snapshot.exists()) {
      window.NM_CONFIG.token = snapshot.val();
      console.log("Public configuration loaded.");
    } else {
      console.error("Token not found at secrets/token.");
    }
  } catch (error) {
    console.error("Firebase error:", error);
  }

  return window.NM_CONFIG;
})();
