# Calendario de Adviento 🎄

Un calendario de adviento web: 25 casillas, una por cada día del 1 al 25 de
diciembre. Cada casilla guarda una foto y un mensaje.

**Las reglas:** solo se pueden abrir las casillas del día de hoy y de los días
anteriores. Las futuras siguen con candado. Todo lo que ya se abrió queda
guardado y se puede volver a ver cuantas veces quiera.

---

## 1. Escribir el contenido

Edita **solo** el archivo `contenido.js`.

Arriba están los ajustes generales:

```js
const CONFIG = {
  paraQuien: "Mi amor",   // sale en el saludo de la portada
  firma: "Christian",     // sale al final de cada tarjeta
  anio: 2026,             // año en el que se regala
};
```

Y debajo, los 25 días:

```js
7: {
  titulo: "El día que te conocí",
  mensaje: "Primer párrafo.\nSegundo párrafo.",
  foto: "https://i.imgur.com/abc123.jpg",
},
```

- `titulo` — opcional, puedes dejarlo `""`.
- `mensaje` — usa `\n` para separar párrafos.
- `foto` — opcional. Si la dejas `""` la tarjeta se ve bien igual, solo con texto.

### Importante con los enlaces de las fotos

Tiene que ser un enlace **directo a la imagen** (termina en `.jpg`, `.png`,
`.webp`). Los enlaces de "compartir" de Google Photos o Google Drive **no
funcionan** como imagen.

Lo que sí funciona:

- Subirlas a [imgur.com](https://imgur.com) o [postimages.org](https://postimages.org)
  y copiar el enlace directo.
- O meter las fotos en este mismo repositorio: crea una carpeta `fotos/`, pon
  ahí `01.jpg`, `02.jpg`… y escribe `foto: "fotos/01.jpg"`. Esta opción es la
  más segura: nadie puede borrar las imágenes.

Si un enlace se rompe, esa tarjeta simplemente muestra el mensaje sin foto.

---

## 2. Publicar en GitHub Pages

Desde esta carpeta, en la terminal:

```bash
git init
git add .
git commit -m "Calendario de adviento"
git branch -M main
```

Crea un repositorio vacío en GitHub (puede ser **privado**: Pages funciona
igual en cuentas con Pages para repos privados; si tu cuenta es gratuita,
hazlo **público** — nadie va a encontrar la URL si no la compartes).

Luego conéctalo y súbelo (cambia `TU-USUARIO` y `NOMBRE-REPO`):

```bash
git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPO.git
git push -u origin main
```

Y en GitHub:

1. Entra al repositorio → **Settings** → **Pages**
2. En *Source* elige **Deploy from a branch**
3. Branch: **main**, carpeta: **/ (root)** → **Save**
4. Espera 1-2 minutos y refresca. Arriba aparecerá la URL:

```
https://TU-USUARIO.github.io/NOMBRE-REPO/
```

Esa es la URL que le mandas. 💛

### Para actualizar algo después

```bash
git add .
git commit -m "Mensajes de la semana"
git push
```

En 1-2 minutos los cambios están online. Si no los ves, recarga con
`Ctrl+Shift+R` (o `Cmd+Shift+R`).

---

## 3. Probarlo antes de regalarlo

Ábrelo en tu navegador sin subir nada:

```bash
python3 -m http.server 8000
```

y entra a `http://localhost:8000`.

Hoy solo podrás abrir la casilla del día 1 — así es el calendario. Para
revisar que los 25 días estén bien escritos **antes** de regalarlo, cambia
temporalmente en `contenido.js`:

```js
anio: 2025,   // un año pasado = todas las casillas abiertas
```

Revisa todo, y **acuérdate de volver a poner `anio: 2026` antes de hacer el
push final**. Si no, ella verá las 25 casillas abiertas desde el primer día.

---

## Volver a ver la animación

Al hacer clic, el regalo tarda **3 segundos** en abrirse: se sacude, la tapa lo
intenta dos veces y vuelve a caer, se escapa un hilo de luz por la rendija, y a
la tercera salta y sale disparada con el moño puesto mientras estalla el confeti.

**Un regalo ya abierto NO repite la animación** — va directo a la tarjeta. Es a
propósito: tres segundos cada vez que quiere releer algo se haría pesado.

Por eso, si abriste el día de hoy una vez y ya no ves nada, no está roto. Para
volver a verla, abre la consola del navegador (F12 → Console) y ejecuta:

```js
localStorage.clear()
```

Luego recarga. Todos los regalos vuelven a estar "sin abrir".

> **Si no ves ninguna animación, en ningún regalo:** revisa
> *Ajustes del sistema → Accesibilidad → Pantalla → Reducir movimiento*. Si está
> activado, la página respeta esa preferencia y abre las tarjetas al instante,
> sin animación ni confeti. Es lo correcto para quien se marea con el
> movimiento, pero si lo tienes puesto sin querer, no verás nada.

---

## Música en un día

El día 5 lleva la canción. En `contenido.js`:

```js
musica: "https://www.youtube.com/watch?v=ko70cExuzZM",
```

Suena **solo el audio** (el reproductor es invisible), arranca al abrirse la
tarjeta, se repite en bucle y **se corta al cerrarla**. Para ponerle música a
otro día, copia esa línea dentro de ese día y cambia el enlace.

Bajo el mensaje aparece un botón para silenciarla o volver a ponerla.

**Sobre el autoplay:** en el ordenador suele arrancar sola, porque el clic en
el regalo cuenta como permiso. **En iPhone casi nunca** — Safari lo bloquea. No
es un fallo: en ese caso el botón pone "Poner nuestra canción" y con un toque
suena. Si YouTube no responde, el botón pasa a ser un enlace para abrir la
canción allí, en vez de quedarse cargando para siempre.

---

## Contador y efectos

El día 11 lleva dos extras. Ambos son opcionales y se activan por día en
`contenido.js`.

**Lluvia de flores** en vez del confeti dorado:

```js
efecto: "flores",
```

**Contador en vivo**, con meses, días, horas, minutos y segundos. Corre
mientras la tarjeta está abierta y se para al cerrarla:

```js
contador: {
  desde: "2025-10-11T00:00",
  titulo: "Llevamos juntos",
},
```

> **Cambia la hora.** Ahora está a medianoche (`T00:00`). Los minutos y los
> segundos solo significan algo si pones la hora real. Si fue a las ocho y
> media de la tarde, escribe `"2025-10-11T20:30"`.

Los meses se cuentan por calendario, no dividiendo entre 30 días: el "14 meses"
cae exacto el día 11 de cada mes, que es de lo que se trata.

---

## Notas

- **Dónde se guarda lo abierto:** en el navegador de ella
  (`localStorage`), no en un servidor. Si cambia de teléfono o borra los datos
  del navegador, las casillas vuelven a verse como "sin abrir" — pero todas las
  de días pasados siguen siendo accesibles, así que no pierde nada.
- Para reiniciar tu propia prueba: abre la consola del navegador (F12) y ejecuta
  `localStorage.clear()`, luego recarga.
- Funciona en móvil y en escritorio.

## Archivos

| Archivo | Qué es |
|---|---|
| `contenido.js` | **Lo único que editas:** mensajes, fotos y ajustes |
| `index.html` | Estructura de la página |
| `estilos.css` | Diseño: regalos, moños, nieve y los 3 segundos de apertura |
| `app.js` | Lógica: fechas, candados, memoria de lo abierto, confeti |
| `vendor/confetti.js` | Librería [canvas-confetti](https://github.com/catdad/canvas-confetti) v1.9.4 (ISC) |
