import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDdJZtLmq6BkOstvkpuCX8KxBmFCVHn9pQ",
  authDomain: "full-app-test-b31cc.firebaseapp.com",
  databaseURL: "https://full-app-test-b31cc-default-rtdb.firebaseio.com/",
  projectId: "full-app-test-b31cc",
  storageBucket: "full-app-test-b31cc.firebasestorage.app",
  messagingSenderId: "614535093609",
  appId: "1:614535093609:web:2539d174a4f278823fb1f8",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
