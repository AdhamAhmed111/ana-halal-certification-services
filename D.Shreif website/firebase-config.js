import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, deleteDoc }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserSessionPersistence }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCOw4myEKwVt_wvLKRR5uP-pDWJbCMvtxg",
  authDomain: "ana-halal-certificate-services.firebaseapp.com",
  projectId: "ana-halal-certificate-services",
  storageBucket: "ana-halal-certificate-services.firebasestorage.app",
  messagingSenderId: "451031211409",
  appId: "1:451031211409:web:656f7bad3907c055860e30"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// رقم الشهادة فيه "/" فمينفعش يبقى ID مباشرة، فبنحوله
export const certId = (n) => encodeURIComponent(String(n).trim().toLowerCase());

export { collection, doc, getDoc, getDocs, setDoc, deleteDoc,
         signInWithEmailAndPassword, signOut, onAuthStateChanged };
setPersistence(auth, browserSessionPersistence);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
