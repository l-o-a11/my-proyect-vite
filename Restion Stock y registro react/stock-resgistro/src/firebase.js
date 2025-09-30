// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAd7YzrMgw_JWPHSP56m5UFTuzbiRz25As",
  authDomain: "stock-registro.firebaseapp.com",
  projectId: "stock-registro",
  storageBucket: "stock-registro.firebasestorage.app",
  messagingSenderId: "639886562879",
  appId: "1:639886562879:web:bb287b7fb7874b737eca8a",
  measurementId: "G-VW3NE5STNN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);