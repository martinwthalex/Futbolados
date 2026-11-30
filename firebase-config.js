// Configuración web de Firebase.
//
// Estos valores NO son secretos: identifican el proyecto y el navegador los
// necesita para hablar con Firebase, así que cualquier visitante de la web los
// ve igualmente. La seguridad real está en:
//   - firestore.rules (quién puede leer y escribir cada documento)
//   - las restricciones de la API key en Google Cloud (solo dominios propios)
//   - App Check con reCAPTCHA Enterprise (solo esta web puede usar Firebase)
// Ver la sección "Seguridad" del README.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app-check.js";

// Clave pública de reCAPTCHA Enterprise (solo válida en los dominios permitidos)
const RECAPTCHA_SITE_KEY = "6LffVjouAAAAAIUwSdX_zp3kcTbE8fSgbFpvzTyU";

const firebaseConfig = {
  apiKey: "AIzaSyAYPE4cbHey4WctG5X9BiWYTXjpA5gFh1A",
  authDomain: "futbolados-b55dd.firebaseapp.com",
  projectId: "futbolados-b55dd",
  storageBucket: "futbolados-b55dd.firebasestorage.app",
  messagingSenderId: "316679757078",
  appId: "1:316679757078:web:e12820b9b20e19834c4437"
};

const app = initializeApp(firebaseConfig);

// Debe ir antes de usar Auth o Firestore: cada petición lleva un token que
// demuestra que viene de esta web y no de un script.
initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
  isTokenAutoRefreshEnabled: true
});
