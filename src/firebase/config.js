import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBAQFucxPcnS2LDlBWK_cPCyddcljBON7k",
  authDomain: "carnewshowroom.firebaseapp.com",
  projectId: "carnewshowroom",
  storageBucket: "carnewshowroom.firebasestorage.app",
  messagingSenderId: "252244996757",
  appId: "1:252244996757:web:604efd9d6784aa56f6e19c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);