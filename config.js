//CODED BY MAXPERRY@WORMSTUDIOS.ORG. REMOVAL OF THIS TEXT OR USES OF THIS CODE OUTSIDE OF NUCLEAR MEATBALL IS UNLAWFUL.
import { initializeApp } from "https://gstatic.com";
import { getDatabase, ref, get, child } from "https://gstatic.com";

// 1. Initialize global config immediately
window.NM_CONFIG = {
  owner: "Max-Perry-Worm",
  repo: "Nucular-meatball",
  branch: "main",
  token: null
};

// 2. Replace with your Firebase project's config
const firebaseConfig = {
    apiKey: "AIzaSyBBpvbPgHt12fC5c5o7VjrqmQuyIXBf7dg",
    authDomain: "meatball-2d006.firebaseapp.com",
    projectId: "meatball-2d006",
    storageBucket: "meatball-2d006.firebasestorage.app",
    messagingSenderId: "807804795007",
    appId: "1:807804795007:web:e0e45012f6ca7b42aa674a",
    measurementId: "G-BPZ02D3PWP"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 3. Fetch token from Realtime Database (secrets/token)
window.NM_CONFIG_READY = (async () => {
  try {
    const snapshot = await get(child(ref(db), "secrets/token"));
    if (snapshot.exists()) {
      window.NM_CONFIG.token = snapshot.val();
    } else {
      console.error("Token not found at secrets/token in Realtime Database.");
    }
  } catch (error) {
    console.error("Failed to fetch token from Firebase:", error);
  }
  return window.NM_CONFIG;
})();
