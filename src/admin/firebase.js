import { initializeApp } from "firebase/app";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged,
  signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword
} from "firebase/auth";
import {
  getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FB_API_KEY,
  authDomain: process.env.REACT_APP_FB_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FB_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FB_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FB_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FB_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const provider = new GoogleAuthProvider();

const ADMIN_EMAIL = process.env.REACT_APP_ADMIN_EMAIL;

function isAllowed(user) {
  return !!user && user.email === ADMIN_EMAIL;
}

export async function loginWithGoogle() {
  const res = await signInWithPopup(auth, provider);
  if (!isAllowed(res.user)) {
    await signOut(auth);
    throw new Error("Not authorized.");
  }
  return res.user;
}

export async function loginWithEmailPassword(email, password) {
  const res = await signInWithEmailAndPassword(auth, email, password);
  if (!isAllowed(res.user)) {
    await signOut(auth);
    throw new Error("Not authorized.");
  }
  return res.user;
}

export async function registerAdminEmailPassword(email, password) {
  // Run once to create your admin user with email/password
  const res = await createUserWithEmailAndPassword(auth, email, password);
  if (!isAllowed(res.user)) {
    await signOut(auth);
    throw new Error("Created user is not the admin email.");
  }
  return res.user;
}

export function watchAuth(cb) {
  return onAuthStateChanged(auth, (user) => cb(isAllowed(user) ? user : null));
}

export function logout() { return signOut(auth); }

// Firestore helpers
export const projectsCol = collection(db, "projects");
export async function fetchProjects() {
  const snap = await getDocs(projectsCol);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function createProject(p) {
  return addDoc(projectsCol, { ...p, createdAt: serverTimestamp() });
}
export async function updateProject(id, p) {
  return updateDoc(doc(db, "projects", id), p);
}
export async function removeProject(id) {
  return deleteDoc(doc(db, "projects", id));
}
