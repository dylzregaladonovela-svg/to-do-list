import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Tu configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC1AVHoi6J4M2MIYpzwoIwsB_-urPaUA8A",
  authDomain: "to-do-lits.firebaseapp.com",
  projectId: "to-do-lits",
  storageBucket: "to-do-lits.firebasestorage.app",
  messagingSenderId: "511597763933",
  appId: "1:511597763933:web:e956b496ee86498fbedcb4",
  measurementId: "G-G0Y6KDDGZT"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const tareasRef = collection(db, "tareas");

const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Cargar tareas desde Firebase al abrir la página
async function mostrarTareas() {
  listContainer.innerHTML = "";
  const consulta = await getDocs(tareasRef);
  consulta.forEach((documento) => {
    const li = document.createElement("li");
    li.textContent = documento.data().texto;

    const span = document.createElement("span");
    span.innerHTML = "\u00d7"; // La "X" para borrar
    span.onclick = async () => {
      await deleteDoc(doc(db, "tareas", documento.id));
      mostrarTareas();
    };

    li.appendChild(span);
    listContainer.appendChild(li);
  });
}

// Hacer que tu botón onclick="addTask()" funcione con type="module"
window.addTask = async function() {
  if (inputBox.value.trim() === "") {
    alert("¡Tienes que escribir una tarea!");
    return;
  }
  await addDoc(tareasRef, {
    texto: inputBox.value,
    fecha: new Date()
  });
  inputBox.value = "";
  mostrarTareas();
};
mostrarTareas();
