import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* 🔴 FIREBASE CONFIG (REAL PLACE HERE) */
const firebaseConfig = {
  apiKey: "AIzaSyC_wDvkQHALNahFKT05zBNHdHNms4ddH54",
  authDomain: "girlsride-bbdcb.firebaseapp.com",
  projectId: "girlsride-bbdcb",
  storageBucket: "girlsride-bbdcb.firebasestorage.app",
  messagingSenderId: "368019274991",
  appId: "1:368019274991:web:bb21d459f6444ea04c6f1a",
  measurementId: "G-C1N1G1GQSN"
};

/* INIT */
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

/* EMAIL CHECK */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* PASSWORD CHECK */
function validatePassword(pwd) {
  return pwd.length >= 8;
}

/* =========================
   REGISTER + FIRESTORE SAVE
========================= */
window.signup = async function () {
  const name = document.getElementById("sName").value;
  const id = document.getElementById("sId").value;
  const branch = document.getElementById("sBranch").value;
  const year = document.getElementById("sYear").value;
  const room = document.getElementById("sRoom").value;
  const email = document.getElementById("sEmail").value;
  const phone = document.getElementById("sPhone").value;
  const password = document.getElementById("sPwd").value;

  if (!validateEmail(email)) {
    alert("Invalid Email");
    return;
  }

  if (!validatePassword(password)) {
    alert("Password must be 8+ characters");
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCred.user;

    /* 🔥 SAVE TO FIRESTORE */
    await setDoc(doc(db, "students", user.uid), {
      name,
      studentId: id,
      branch,
      year,
      room,
      email,
      phone,
      createdAt: new Date()
    });

    alert("Registration Successful 🎉");
    document.getElementById("successOverlay").classList.add("show");

  } catch (err) {
    alert(err.message);
  }
};

/* =========================
   LOGIN
========================= */
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!validateEmail(email)) {
    alert("Invalid Email");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);

    alert("Login Success 🚀");
    window.location.href = "index.html";

  } catch (err) {
    alert("Login Failed: " + err.message);
  }
};