// Configurações do Firebase
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAOcRDBJEqx7R5KGyIIsHu0PKfub5mq1qk",
  authDomain: "ajuda-38ac1.firebaseapp.com",
  databaseURL: "https://ajuda-38ac1-default-rtdb.firebaseio.com",
  projectId: "ajuda-38ac1",
  storageBucket: "ajuda-38ac1.firebasestorage.app",
  messagingSenderId: "413171536339",
  appId: "1:413171536339:web:d455598b8d5e4ed7cb9f26",
  measurementId: "G-S11C5GGE5W"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();