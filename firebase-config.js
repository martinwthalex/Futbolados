// Configuración web de Firebase.
//
// Estos valores NO son secretos: identifican el proyecto y el navegador los
// necesita para hablar con Firebase, así que cualquier visitante de la web los
// ve igualmente. La seguridad real está en:
//   - firestore.rules (quién puede leer y escribir cada documento)
//   - las restricciones de la API key en Google Cloud (solo dominios propios)
//   - App Check (opcional, bloquea clientes que no sean esta web)
// Ver la sección "Seguridad" del README.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYPE4cbHey4WctG5X9BiWYTXjpA5gFh1A",
  authDomain: "futbolados-b55dd.firebaseapp.com",
  projectId: "futbolados-b55dd",
  storageBucket: "futbolados-b55dd.firebasestorage.app",
  messagingSenderId: "316679757078",
  appId: "1:316679757078:web:e12820b9b20e19834c4437"
};

initializeApp(firebaseConfig);
