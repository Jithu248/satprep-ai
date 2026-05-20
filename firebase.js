import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAj6lpnj4RuqCzWbozp1f7DCF3XNLUcq-w",
  authDomain: "satprep-ai.firebaseapp.com",
  projectId: "satprep-ai",
  storageBucket: "satprep-ai.appspot.com",
  messagingSenderId: "626771265255",
  appId: "1:626771265255:web:e30e1b6290382b99944442"
};

const app = initializeApp(firebaseConfig);

export default app;
