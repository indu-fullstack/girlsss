import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* Firebase Config */
const firebaseConfig = {
  apiKey: "AIzaSyC_wDvkQHALNahFKT05zBNHdHNms4ddH54",
  authDomain: "girlsride-bbdcb.firebaseapp.com",
  projectId: "girlsride-bbdcb",
  storageBucket: "girlsride-bbdcb.firebasestorage.app",
  messagingSenderId: "368019274991",
  appId: "1:368019274991:web:bb21d459f6444ea04c6f1a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* VALIDATION */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

/* SIGNUP */
window.signup = async function () {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email || !validateEmail(email)) {
    alert("Enter valid email");
    return;
  }

  if (!password || !validatePassword(password)) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Signup Successful 🎉");
  } catch (error) {
    alert(error.message);
  }
};

/* LOGIN */
window.login = async function () {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email || !validateEmail(email)) {
    alert("Enter valid email");
    return;
  }

  if (!password || !validatePassword(password)) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    const user = userCredential.user;

    // 🔥 IMPORTANT FIX (THIS WAS MISSING)
    localStorage.setItem("studentEmail", user.email);

    alert("Login Successful 🚀");

    window.location.href = "index.html";

  } catch (error) {
    alert(error.message);
  }
};

/* GOOGLE LOGIN */
const provider = new GoogleAuthProvider();

window.googleLogin = async function () {
  try {
    const result = await signInWithPopup(auth, provider);

    // 🔥 SAVE GOOGLE EMAIL TOO
    localStorage.setItem("studentEmail", result.user.email);

    alert("Google Login Successful 🚀");

    window.location.href = "girlss.html";

  } catch (error) {
    alert(error.message);
  }
};

/* PHONE OTP */
window.sendOTP = function () {
  const phoneNumber = document.getElementById("phone")?.value.trim();

  if (!phoneNumber) {
    alert("Enter phone number");
    return;
  }

  window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
    size: 'normal'
  });

  signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier)
    .then((confirmationResult) => {
      window.confirmationResult = confirmationResult;
      alert("OTP Sent 📩");
    })
    .catch((error) => {
      alert(error.message);
    });
};

/* VERIFY OTP */
window.verifyOTP = function () {
  const code = document.getElementById("otp")?.value.trim();

  window.confirmationResult.confirm(code)
    .then((result) => {

      // 🔥 SAVE PHONE USER EMAIL (IF AVAILABLE)
      localStorage.setItem("studentEmail", result.user.phoneNumber);

      alert("Phone Login Successful 🚀");

      window.location.href = "index.html";

    })
    .catch(() => {
      alert("Invalid OTP ❌");
    });
};