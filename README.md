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

La configuración de Firebase está en el `<script type="module">` de `index.html`. Para usar un proyecto propio:

1. Crea un proyecto en [Firebase](https://console.firebase.google.com/) y añade una app web.
2. Activa **Authentication → Email/Password** y **Cloud Firestore**.
3. Sustituye el objeto `firebaseConfig` de `index.html` por el de tu proyecto.

Firestore usa dos colecciones: `usuarios` (nombre y avatar de cada jugador) y `puntuaciones` (mejor puntuación por usuario).

## Estructura

```text
index.html          Pantallas (login, registro, menú, juego, final, ranking) e init de Firebase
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
