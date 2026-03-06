import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD7AG7JU_gpyYWkneSG8t3BHQ84Kxbw9p0",
  authDomain: "job-platform-d93c9.firebaseapp.com",
  projectId: "job-platform-d93c9",
  storageBucket: "job-platform-d93c9.firebasestorage.app",
  messagingSenderId: "461621543845",
  appId: "1:461621543845:web:89bfd5d715f738b1579e4c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);