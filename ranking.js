// FUNCIONES DE FIREBASE PARA GUARDAR Y MOSTRAR RANKING

// Inicialización de Firestore (Firebase modular)
import { getFirestore, collection, getDocs, query, orderBy, limit, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js";
import { getApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-auth.js";
const db = getFirestore(getApp());

const TOP_N = 10;

const backButtonRanking = document.getElementById("back-btn-ranking");

backButtonRanking.addEventListener("click", () => {window.mostrarSeccion(document.getElementById("menu-container"));});

async function guardarPuntuacion(nombre, avatar, puntos) {
  const db = getFirestore(getApp());
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) return;
  const uid = user.uid;
  const puntuacionRef = doc(db, "puntuaciones", uid);
  const docSnap = await getDoc(puntuacionRef);
  let guardar = false;
  if (!docSnap.exists()) {
    guardar = true;
  } else {
    const data = docSnap.data();
    if (puntos > (data.puntos || 0)) {
      guardar = true;
    }
  }
  if (guardar) {
    await setDoc(puntuacionRef, { nombre, avatar, puntos });
  }
}

async function cargarRanking() {
  const tabla = document.getElementById("ranking-table");
  tabla.innerHTML = `
    <tr>
      <th>Jugador</th>
      <th>Puntos</th>
    </tr>`;

  const puntuacionesRef = collection(db, "puntuaciones");
  const q = query(puntuacionesRef, orderBy("puntos", "desc"));
  const snapshot = await getDocs(q);

  // Recoge todas las puntuaciones, solo la mejor por usuario
  const users = {};
  snapshot.forEach(doc => {
    const data = doc.data();
    if (!users[data.nombre] || data.puntos > users[data.nombre].puntos) {
      users[data.nombre] = { ...data };
    }
  });

  // Array de usuarios ordenados por puntos
  const ranking = Object.values(users).sort((a, b) => b.puntos - a.puntos);

  // Usuario actual
  const currentName = localStorage.getItem("nombreJugador");
  let currentIndex = ranking.findIndex(u => u.nombre === currentName);

  // Mostrar top 10
  for (let i = 0; i < Math.min(TOP_N, ranking.length); i++) {
    const user = ranking[i];
    addRankingRow(tabla, user, user.nombre === currentName, null);
  }

  // Si el usuario actual no está en el top 10, añádelo como última fila
  if (currentName && currentIndex >= TOP_N) {
    addRankingRow(tabla, ranking[currentIndex], true, currentIndex + 1);
  }
}

// Solo se aceptan los avatares que vienen con el juego
const AVATAR_PERMITIDO = /^src\/img\/avatars\/(messi|cr7|einstein|gandhi)\.png$/;
const AVATAR_POR_DEFECTO = "src/img/avatars/messi.png";

// Construye la fila con nodos DOM y textContent: los datos de Firestore
// nunca se interpretan como HTML (evita XSS con nombres maliciosos).
function addRankingRow(tabla, user, isCurrent, position) {
  const row = tabla.insertRow();
  if (isCurrent) row.classList.add("ranking-current");

  const cellName = row.insertCell(0);
  const cellPoints = row.insertCell(1);

  const img = document.createElement("img");
  img.src = AVATAR_PERMITIDO.test(String(user.avatar)) ? user.avatar : AVATAR_POR_DEFECTO;
  img.width = 32;
  img.height = 32;
  img.alt = "";
  img.className = "ranking-avatar";

  const name = document.createElement("span");
  name.textContent = String(user.nombre ?? "Jugador").slice(0, 20);

  if (position !== null) {
    const pos = document.createElement("span");
    pos.className = "ranking-pos";
    pos.textContent = `(#${position})`;
    name.append(" ", pos);
  }

  cellName.append(img, " ", name);
  cellPoints.textContent = Number.isFinite(user.puntos) ? user.puntos : 0;
}

window.guardarPuntuacion = guardarPuntuacion;
window.cargarRanking = cargarRanking;
