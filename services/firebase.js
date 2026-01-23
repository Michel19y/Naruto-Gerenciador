// services/firebase.ts
import { initializeApp } from 'firebase/app';
import { addDoc, collection, deleteDoc, doc, getDocs, getFirestore, updateDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAbBdc-sRQcz2olK98Y9P2GfVzD6HhoBdQ",
  authDomain: "narutogerenciador.firebaseapp.com",
  projectId: "narutogerenciador",
  storageBucket: "narutogerenciador.firebasestorage.app",
  messagingSenderId: "666018579115",
  appId: "1:666018579115:web:5c554f39d5400a1cf42dee",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { addDoc, collection, deleteDoc, doc, getDocs, updateDoc };

