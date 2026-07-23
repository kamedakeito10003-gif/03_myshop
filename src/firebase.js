// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD0i47h8ennSW9TdFM_P1sbzmkgfX1-L2s",
    authDomain: "react-ecsite-10cc9.firebaseapp.com",
    projectId: "react-ecsite-10cc9",
    storageBucket: "react-ecsite-10cc9.firebasestorage.app",
    messagingSenderId: "1085276386022",
    appId: "1:1085276386022:web:d852386286e848b39c8127"

};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);