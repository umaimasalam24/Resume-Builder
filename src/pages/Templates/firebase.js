import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAI9v6L15sEY1sJ7FxJTJj8gwigzF_c9Iw",
  authDomain: "hackathon-7667b.firebaseapp.com",
  projectId: "hackathon-7667b",
  storageBucket: "hackathon-7667b.firebasestorage.app",
  messagingSenderId: "17864567044",
  appId: "1:17864567044:web:293fa0047980f27abbc851",
  measurementId: "G-CHD5CEMWRY"
};



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getFirestore(app);

export { db };
const handleSave = async () => {
  await setDoc(doc(db, "resumes", "unique_resume_id"), data);
  alert("Resume saved!");
};