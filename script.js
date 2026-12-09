import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  onSnapshot 
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

//configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA3FVHnHCMEBCYjpgbTCHjPpoCeTLhXQjA",
  authDomain: "mi-lista-dcc49.firebaseapp.com",
  projectId: "mi-lista-dcc49",
  storageBucket: "mi-lista-dcc49.firebasestorage.app",
  messagingSenderId: "40738839783",
  appId: "1:40738839783:web:04a91c794b571da94ed642",
  measurementId: "G-7KCXNMFL0Q"
};

//inicializar Firebase y Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const tareasRef = collection(db, "Tarea");

const inputbox = document.getElementById('input-box');
const listcontainer = document.getElementById('list-container');
const addBtn = document.getElementById('add-btn');

//agregar tarea a Firestore
async function addTask() {
  const texto = inputbox.value.trim();
  if (texto === "") {
    alert("Por favor escribe una tarea");
    return;
  }

  try {
    await addDoc(tareasRef, {
      Titulo: texto
    });
    inputbox.value = "";
  } catch (error) {
    console.error("Error al guardar la tarea:", error);
  }
}

addBtn.addEventListener("click", addTask);

//escuchar cambios en tiempo real y mostrar las tareas en pantalla
onSnapshot(tareasRef, (snapshot) => {
  listcontainer.innerHTML = "";

  snapshot.forEach((documento) => {
    const data = documento.data();
    
    const li = document.createElement("li");
    li.textContent = data.Titulo;

    const span = document.createElement("span");
    span.innerHTML = "\u00d7";

    // Eliminar documento en Firestore al hacer clic en la X
    span.onclick = async function () {
      try {
        await deleteDoc(doc(db, "Tarea", documento.id));
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    };

    li.appendChild(span);
    listcontainer.appendChild(li);
  });
});
