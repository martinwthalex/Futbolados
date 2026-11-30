# Futbolados

Juego de preguntas de fútbol para el navegador hecho con **HTML5 Canvas, CSS y JavaScript**, con cuentas de usuario y ranking online en **Firebase**.

## Cómo se juega

Tienes **60 segundos** para acertar todas las preguntas que puedas. Cada pregunta tiene cuatro opciones; al responder pasas a la siguiente. Cuando se acaba el tiempo se guarda tu puntuación y puedes compararla con el resto de jugadores en el ranking.

## Características

- **115 preguntas** de fútbol en `data/preguntas.json`, barajadas en cada partida.
- Registro e inicio de sesión con email y contraseña (Firebase Authentication) y elección de avatar.
- **Ranking Top 10** guardado en Cloud Firestore; solo se actualiza si superas tu mejor marca.
- Barra de tiempo dibujada en canvas con degradado de color.
- Animaciones en canvas: confeti y balón rebotando al acertar, fondo de estadio adaptado a la orientación.
- Música de menú que se acelera progresivamente en los últimos 15 segundos, efectos de sonido y botón de silencio.
- Diseño adaptado a móvil en vertical y horizontal.

## Ejecutar en local

El juego carga las preguntas con `fetch` y usa módulos ES, así que hay que servirlo con un servidor HTTP (abrir `index.html` directamente no funciona):

```bash
npx serve .
# o
python -m http.server 8000
```

Y abrir `http://localhost:8000` (o el puerto que indique el servidor).

### Usar tu propio Firebase

La configuración de Firebase está en `firebase-config.js`. Para usar un proyecto propio:

1. Crea un proyecto en [Firebase](https://console.firebase.google.com/) y añade una app web.
2. Activa **Authentication → Email/Password** y **Cloud Firestore**.
3. Sustituye el objeto `firebaseConfig` de `firebase-config.js` por el de tu proyecto (y el id de `.firebaserc`).
4. Publica las reglas de `firestore.rules` (`firebase deploy --only firestore:rules`, o pégalas en *Firestore → Reglas*).

Firestore usa dos colecciones: `usuarios` (nombre y avatar de cada jugador, privado) y `puntuaciones` (mejor puntuación por usuario, visible en el ranking).

## Seguridad

La configuración web de Firebase **no es un secreto**: el navegador la necesita para conectarse, así que cualquier visitante la puede ver. La protección está en el servidor y en el cliente:

- **Reglas de Firestore** (`firestore.rules`): cada jugador solo puede leer y crear su propio perfil; la puntuación solo la escribe su dueño, debe ser un entero entre 0 y 115, solo puede subir, y el nombre y el avatar tienen que coincidir con su perfil (nadie puede suplantar a otro). Todo lo demás está cerrado.
- **Sin XSS en el ranking**: los nombres y avatares se pintan con `textContent` y nodos DOM, nunca con `innerHTML`, y solo se aceptan los avatares del juego.
- **App Check con reCAPTCHA Enterprise**: Firestore y Auth solo aceptan peticiones que llevan un token emitido para esta web, así que no se pueden usar desde scripts o desde otras webs aunque tengan la configuración.
- **API key restringida** a los dominios del juego y a las APIs de Firebase que usa.
- **Content Security Policy** en `index.html`: solo se ejecutan scripts propios y del SDK de Firebase, y solo se conecta con los servicios de Firebase.
- **Validación de entrada**: nombre de 1 a 20 caracteres y contraseña de 6 como mínimo. El email no se duplica en Firestore.

## Estructura

```text
index.html          Pantallas (login, registro, menú, juego, final, ranking) y CSP
firebase-config.js  Inicialización de Firebase
firestore.rules     Reglas de seguridad de Firestore
main.js             Navegación entre pantallas y datos del jugador
login.js            Registro e inicio de sesión
quiz.js             Lógica de la partida, temporizador y animaciones en canvas
ranking.js          Guardado y carga del ranking en Firestore
sound.js            Música, efectos y silencio
styles.css          Estilos y diseño responsive
data/preguntas.json Banco de preguntas
src/                Audio, avatares, fondos y sprites
```

## Añadir preguntas

Cada pregunta en `data/preguntas.json` sigue este formato:

```json
{
  "pregunta": "¿Qué selección ha ganado más Copas del Mundo?",
  "opciones": ["Italia", "Brasil", "Alemania", "Argentina"],
  "respuesta": "Brasil"
}
```
