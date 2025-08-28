// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMb8jRCdfOOFfj7W1HnvQDjmQk64JeWAM",
  authDomain: "pack-and-meet.firebaseapp.com",
  projectId: "pack-and-meet",
  storageBucket: "pack-and-meet.firebasestorage.app",
  messagingSenderId: "454591041694",
  appId: "1:454591041694:web:c742bf698f68600eec6b8f"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);   // ✅ initialize authentication

// sign in button
const signin = document.getElementById('signin');  // ✅ don't use .value here
signin.addEventListener("click", function (event) {
    event.preventDefault();

    // inputs
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            alert("Account created successfully for " + user.email);
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert("Error: " + errorMessage);
        });
});
