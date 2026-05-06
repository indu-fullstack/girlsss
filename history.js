import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* Firebase Config */
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "girlsride-bbdcb.firebaseapp.com",
  projectId: "girlsride-bbdcb",
  storageBucket: "girlsride-bbdcb.appspot.com",
  messagingSenderId: "368019274991",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* 🔥 GET LOGGED IN EMAIL */
const userEmail = localStorage.getItem("studentEmail");

/* CHECK LOGIN */
if (!userEmail) {
  alert("User not logged in. Please login first.");
  window.location.href = "login.html";
}

/* LOAD HISTORY */
async function loadHistory() {

  console.log("Logged Email:", userEmail);

  const q = query(
    collection(db, "bookings"),
    where("studentEmail", "==", userEmail)   // 🔥 MUST MATCH FIRESTORE FIELD
  );

  const snapshot = await getDocs(q);

  console.log("Total Docs:", snapshot.size);

  const allBookings = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  render(allBookings);
}

/* RENDER UI */
function render(bookings) {
  const grid = document.getElementById("ridesGrid");

  if (!bookings.length) {
    grid.innerHTML = "<h3>No bookings found</h3>";
    return;
  }

  grid.innerHTML = bookings.map(b => `
    <div class="ride-card">
      <h3>${b.studentName || b.name}</h3>
      <p>${b.fromLocation || b.from} ➝ ${b.toLocation || b.to}</p>
      <p>${b.bookingDate || b.date} | ${b.bookingTime || b.time}</p>
      <p>Status: ${b.status || "Booked"}</p>
    </div>
  `).join("");
}

/* START */
loadHistory();