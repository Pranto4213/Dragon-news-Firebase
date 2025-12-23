// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDbf319-7rYQnGig2FNRRSZbNx7AlIlTD0",
  authDomain: "dragon-news-ae0f1.firebaseapp.com",
  projectId: "dragon-news-ae0f1",
  storageBucket: "dragon-news-ae0f1.firebasestorage.app",
  messagingSenderId: "322742701466",
  appId: "1:322742701466:web:e47db81d51520bf0a27e23"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
