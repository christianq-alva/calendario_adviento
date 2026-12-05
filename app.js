/* =========================================================================
   Lógica del calendario. Normalmente no necesitas tocar este archivo.
   ========================================================================= */
(function () {
  "use strict";

  var TOTAL = 25;
  var LS_KEY = "adviento:abiertos:v1";

  /* Orden desordenado de las casillas, como en un calendario de verdad.
     Si quieres que salgan del 1 al 25 en orden, borra este array y deja [].  */
  var ORDEN = [7, 19, 3, 24, 11, 1, 16, 22, 5, 13, 9, 25, 2, 18, 6, 21, 14, 10, 23, 4, 17, 8, 20, 12, 15];

  /* Tamaño de cada regalo (0 alto, 1 mediano, 2 bajo y ancho, 3 pequeño).
     Tabla fija y deliberadamente irregular: con n %% 4 se repetía cada cuatro
     casillas y la rejilla volvía a parecer un patrón. */
  var TAMANOS = [1, 3, 0, 2, 1, 0, 3, 1, 2, 0,
                 1, 2, 3, 0, 1, 3, 2, 0, 1, 2,
                 0, 3, 1, 2, 0];

  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
               "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* ---- Elementos ------------------------------------------------------- */
  var $rejilla   = document.getElementById("rejilla");
  var $contador  = document.getElementById("contador");
  var $saludo    = document.getElementById("saludo");
  var $pista     = document.getElementById("pista");
  var $firmaPie  = document.getElementById("firmaPie");
  var $velo      = document.getElementById("velo");
  var $cerrar    = document.getElementById("cerrar");
  var $foto      = document.getElementById("tarjetaFoto");
  var $img       = document.getElementById("tarjetaImg");
  var $dia       = document.getElementById("tarjetaDia");
  var $titulo    = document.getElementById("tarjetaTitulo");
  var $mensaje   = document.getElementById("tarjetaMensaje");
  var $firma     = document.getElementById("tarjetaFirma");
  var $aviso     = document.getElementById("aviso");
  var $musica    = document.getElementById("musica");
  var $musicaBtn = document.getElementById("musicaBtn");
  var $musicaTxt = document.getElementById("musicaTexto");
  var $musicaIco = document.getElementById("musicaIcono");
  var $musicaMar = document.getElementById("musicaMarco");

  var ultimoFoco = null;
  var timerAviso = null;

  /* ---- Fecha ----------------------------------------------------------- */
  /* Devuelve el número más alto que ya se puede abrir (0 = nada todavía). */
  function diaDesbloqueado() {
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = hoy.getMonth();   // 0 = enero, 11 = diciembre
    var dia = hoy.getDate();

    if (anio > CONFIG.anio) return TOTAL;   // ya pasó esa Navidad: todo abierto
    if (anio < CONFIG.anio) return 0;       // falta un año o más
    if (mes < 11) return 0;                 // aún no es diciembre
    return Math.min(dia, TOTAL);            // diciembre del año correcto
  }

  function diasQueFaltan(n) {
    var hoy = new Date();
    var objetivo = new Date(CONFIG.anio, 11, n);
    var a = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    return Math.round((objetivo - a) / 86400000);
  }

  /* ---- Memoria de lo ya abierto ---------------------------------------- */
  function leerAbiertos() {
    try {
      var guardado = JSON.parse(localStorage.getItem(LS_KEY));
      return Array.isArray(guardado) ? guardado : [];
    } catch (e) {
      return [];
    }
  }

  function guardarAbierto(n) {
    var lista = leerAbiertos();
    if (lista.indexOf(n) === -1) {
      lista.push(n);
      try { localStorage.setItem(LS_KEY, JSON.stringify(lista)); } catch (e) {}
    }
  }

  /* ---- Avisos ---------------------------------------------------------- */
  function avisar(texto) {
    $aviso.textContent = texto;
    $aviso.classList.add("visible");
    clearTimeout(timerAviso);
    timerAviso = setTimeout(function () {
      $aviso.classList.remove("visible");
    }, 3200);
  }

  /* Moño. En SVG porque a punta de border-radius salía un bigote. */
  function lazoSVG() {
    return '<svg class="mono" viewBox="0 0 100 48" aria-hidden="true">' +
      '<path class="aro" d="M50,38 C34,42 10,40 5,28 C1,17 16,9 30,16 C40,21 47,30 50,38 Z"/>' +
      '<path class="aro" d="M50,38 C66,42 90,40 95,28 C99,17 84,9 70,16 C60,21 53,30 50,38 Z"/>' +
      '<rect class="nudo" x="41" y="32" width="18" height="14" rx="5.5"/>' +
    '</svg>';
  }

  /* ---- Piezas del regalo ----------------------------------------------- */
  /* Moño. En SVG porque a punta de border-radius salía un bigote. */
  function lazoSVG() {
    return '<svg class="mono" viewBox="0 0 100 48" aria-hidden="true">' +
      '<path class="aro" d="M50,38 C34,42 10,40 5,28 C1,17 16,9 30,16 C40,21 47,30 50,38 Z"/>' +
      '<path class="aro" d="M50,38 C66,42 90,40 95,28 C99,17 84,9 70,16 C60,21 53,30 50,38 Z"/>' +
      '<rect class="nudo" x="41" y="32" width="18" height="14" rx="5.5"/>' +
    '</svg>';
  }

  /* Confeti con canvas-confetti (vendor/confetti.js). Si la librería no
     cargara por lo que sea, la apertura sigue funcionando igual. */
  function lanzarConfeti(btn) {
    if (typeof window.confetti !== "function" || sinMovimiento()) return;

    var r = btn.getBoundingClientRect();
    var x = (r.left + r.width / 2) / window.innerWidth;
    var y = (r.top + r.height * 0.42) / window.innerHeight;
    var colores = ["#e8cd96", "#f7e8c6", "#9b2b37", "#1f5342", "#ecdcb8", "#c96a3e"];

    /* Primer chorro: sale de la caja hacia arriba. */
    window.confetti({
      particleCount: 85, spread: 62, startVelocity: 46, decay: .92,
      gravity: .95, scalar: .95, ticks: 200,
      origin: { x: x, y: y }, colors: colores, disableForReducedMotion: true
    });

    /* Segundo, más abierto y más lento, para que no se apague de golpe. */
    setTimeout(function () {
      window.confetti({
        particleCount: 45, spread: 120, startVelocity: 26, decay: .9,
        gravity: .8, scalar: .72, ticks: 190,
        origin: { x: x, y: y }, colors: colores, disableForReducedMotion: true
      });
    }, 260);
  }

  function sinMovimiento() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---- Construir la rejilla -------------------------------------------- */
  function ordenValido() {
    if (!ORDEN || ORDEN.length !== TOTAL) return false;
    for (var i = 1; i <= TOTAL; i++) {
      if (ORDEN.indexOf(i) === -1) return false;
    }
    return true;
  }

  function pintar() {
    var limite = diaDesbloqueado();
    var abiertos = leerAbiertos();
    var secuencia = ordenValido() ? ORDEN : null;

    if (!secuencia) {
      secuencia = [];
      for (var k = 1; k <= TOTAL; k++) secuencia.push(k);
    }

    $rejilla.innerHTML = "";

    secuencia.forEach(function (n, idx) {
      var abierta = abiertos.indexOf(n) !== -1;
      var puedeAbrir = n <= limite;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "puerta";
      btn.dataset.dia = String(n);

      if (!puedeAbrir) {
        btn.classList.add("bloqueada");
        btn.setAttribute("aria-label", "Día " + n + " de diciembre, todavía cerrado");
      } else if (abierta) {
        btn.classList.add("abierta");
        btn.setAttribute("aria-label", "Día " + n + " de diciembre, ya abierto. Volver a verlo");
      } else {
        btn.setAttribute("aria-label", "Día " + n + " de diciembre, ábrelo");
      }

      /* La casilla de hoy, si todavía no se ha abierto, brilla. */
      if (n === limite && !abierta && puedeAbrir) btn.classList.add("hoy");

      /* Inclinación mínima y papel de regalo, fijos por día: el mismo
         regalo se ve siempre igual, pero la rejilla no parece un cuadriculado. */
      /* El papel se elige por POSICION en la rejilla, no por día: así dos
         regalos vecinos nunca acaban con el mismo color. */
      btn.dataset.papel = String(idx % 8);
      btn.dataset.tam = String(TAMANOS[n - 1]);
      btn.style.setProperty("--giro", (((n * 37) % 7) - 3) * 0.55 + "deg");

      btn.innerHTML =
        '<span class="etiqueta">Hoy</span>' +
        '<span class="caja">' +
          '<span class="destello"></span>' +
          '<span class="cuerpo"><span class="num">' + n + '</span></span>' +
          '<span class="luz"></span>' +
          '<span class="tapa"><span class="lazo">' + lazoSVG() + '</span></span>' +
          (puedeAbrir ? '<span class="marca">✦</span>'
                      : '<span class="candado">🔒</span>') +
        '</span>';

      btn.addEventListener("click", function () {
        if (!puedeAbrir) {
          btn.classList.remove("sacudir");
          void btn.offsetWidth;
          btn.classList.add("sacudir");
          var faltan = diasQueFaltan(n);
          avisar(faltan === 1
            ? "Paciencia, el regalo del " + n + " se abre mañana ❄"
            : "Todavía no — faltan " + faltan + " días para el " + n + " de diciembre ❄");
          return;
        }

        /* Si ya estaba abierto, no repetimos el show: va directo. */
        if (abierta || sinMovimiento()) { abrir(n); return; }

        /* Primera vez: 3 segundos de apertura antes de la tarjeta. */
        btn.classList.add("abriendo");
        setTimeout(function () { lanzarConfeti(btn); }, 1700);  /* al saltar la tapa */
        setTimeout(function () { abrir(n); }, 2550);
      });

      $rejilla.appendChild(btn);
    });

    actualizarTextos(limite, abiertos.length);
  }

  function actualizarTextos(limite, cuantosAbiertos) {
    $saludo.textContent = CONFIG.paraQuien
      ? CONFIG.paraQuien + ", una sorpresa para cada día hasta Navidad."
      : "Una sorpresa para cada día hasta Navidad.";

    $firmaPie.textContent = CONFIG.firma ? "Hecho con amor por " + CONFIG.firma : "";

    if (limite === 0) {
      var hoy = new Date();
      $contador.textContent = "El calendario abre el 1 de diciembre";
      $pista.textContent = "Hoy es " + hoy.getDate() + " de " + MESES[hoy.getMonth()] +
        ". Vuelve el 1 de diciembre y se abrirá la primera casilla.";
      return;
    }

    $contador.textContent = cuantosAbiertos + " de " + TOTAL + " abiertos";

    var pendientes = limite - cuantosAbiertos;
    if (pendientes > 0) {
      $pista.textContent = pendientes === 1
        ? "Tienes una casilla sin abrir. Las demás puedes volver a verlas cuando quieras."
        : "Tienes " + pendientes + " casillas sin abrir. Las ya abiertas puedes volver a verlas cuando quieras.";
    } else if (limite < TOTAL) {
      $pista.textContent = "Ya viste todo lo de hoy. Mañana se abre el día " + (limite + 1) +
        " — las casillas anteriores siguen aquí para releerlas.";
    } else {
      $pista.textContent = "Lo abriste todo. Feliz Navidad — vuelve a cualquier día cuando quieras ❤";
    }
  }

  /* ---- Música (YouTube, solo el sonido) --------------------------------
     El reproductor es un iframe de 1x1 px: se oye pero no se ve. Se crea al
     abrir la tarjeta y se destruye al cerrarla, así la canción nunca se queda
     sonando por detrás.
     ---------------------------------------------------------------------- */
  var ytPlayer = null, seRindio = null;

  /* Acepta watch?v=, youtu.be/, /embed/, /shorts/ o el ID pelado. */
  function idDeYouTube(url) {
    if (!url) return "";
    var m = String(url).match(/(?:v=|\/embed\/|youtu\.be\/|\/shorts\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(String(url).trim()) ? String(url).trim() : "";
  }

  function cargarAPIYouTube(cb) {
    if (window.YT && window.YT.Player) { cb(); return; }
    var previo = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof previo === "function") previo();
      cb();
    };
    if (document.getElementById("yt-api")) return;   /* ya se está cargando */
    var s = document.createElement("script");
    s.id = "yt-api";
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  }

  function estadoMusica(texto, icono, sonando) {
    $musicaTxt.textContent = texto;
    $musicaIco.textContent = icono;
    $musica.classList.toggle("sonando", !!sonando);
  }

  function modoEnlace(url) {
    /* El reproductor quedó muerto: lo tiramos y dejamos solo el enlace. */
    if (ytPlayer && typeof ytPlayer.destroy === "function") {
      try { ytPlayer.destroy(); } catch (e) {}
    }
    ytPlayer = null;
    $musicaMar.innerHTML = "";
    estadoMusica("Abrir la canción en YouTube", "\u2197", false);
    $musicaBtn.dataset.enlace = url;
  }

  /* Se cancela cuando el REPRODUCTOR avisa de que está listo, no cuando carga
     la API: que el script cargue no significa que el vídeo vaya a sonar. */
  function yaArranco() { clearTimeout(seRindio); seRindio = null; }

  function ponerMusica(url) {
    var id = idDeYouTube(url);
    if (!id) return;

    $musica.hidden = false;
    estadoMusica("Cargando la canción\u2026", "\u266A", false);
    $musicaMar.innerHTML = '<div id="ytHueco"></div>';

    /* Sin conexión, con el vídeo caído o bloqueado por región, al menos
       queda el enlace en vez de un "Cargando..." eterno. */
    clearTimeout(seRindio);
    seRindio = setTimeout(function () { modoEnlace(url); }, 8000);

    cargarAPIYouTube(function () {
      if (!document.getElementById("ytHueco")) return;   /* ya cerró la tarjeta */

      ytPlayer = new window.YT.Player("ytHueco", {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        /* Que el reproductor NAZCA pequeño. Por defecto la API crea un iframe
           de 640x360 y recortar eso a 1px depende del compositor del navegador.
           Pequeño pero no 1x1: algunos navegadores no arrancan un reproductor
           de tamaño cero. Lo invisible lo pone el CSS de .musica-marco. */
        width: 160,
        height: 90,
        playerVars: {
          autoplay: 1, controls: 0, playsinline: 1,
          rel: 0, modestbranding: 1,
          loop: 1, playlist: id        /* loop necesita playlist con el mismo id */
        },
        events: {
          onReady: function (e) {
            yaArranco();
            e.target.playVideo();
            /* Si el navegador bloquea el autoplay (el iPhone casi siempre), el
               estado se queda sin arrancar y hay que ofrecerle el botón. */
            setTimeout(function () {
              if (!ytPlayer || typeof ytPlayer.getPlayerState !== "function") return;
              var st = ytPlayer.getPlayerState();
              if (st !== window.YT.PlayerState.PLAYING &&
                  st !== window.YT.PlayerState.BUFFERING) {
                estadoMusica("Poner nuestra canción", "\u25B6", false);
              }
            }, 1400);
          },
          onStateChange: function (e) {
            yaArranco();
            var P = window.YT.PlayerState;
            if (e.data === P.PLAYING || e.data === P.BUFFERING) {
              estadoMusica("Silenciar la canción", "\u266A", true);
            } else if (e.data === P.PAUSED || e.data === P.ENDED) {
              estadoMusica("Poner nuestra canción", "\u25B6", false);
            }
          },
          onError: function () { modoEnlace(url); }
        }
      });
    });
  }

  function pararMusica() {
    yaArranco();
    if (ytPlayer && typeof ytPlayer.destroy === "function") {
      try { ytPlayer.destroy(); } catch (e) {}
    }
    ytPlayer = null;
    $musicaMar.innerHTML = "";
    $musica.hidden = true;
    $musica.classList.remove("sonando");
    delete $musicaBtn.dataset.enlace;
  }

  $musicaBtn.addEventListener("click", function () {
    if ($musicaBtn.dataset.enlace) {
      window.open($musicaBtn.dataset.enlace, "_blank", "noopener");
      return;
    }
    if (!ytPlayer || typeof ytPlayer.getPlayerState !== "function") return;
    var P = window.YT.PlayerState, st = ytPlayer.getPlayerState();
    if (st === P.PLAYING || st === P.BUFFERING) ytPlayer.pauseVideo();
    else ytPlayer.playVideo();
  });

  /* ---- Abrir una casilla ----------------------------------------------- */
  function abrir(n) {
    var datos = DIAS[n] || {};
    var yaEstaba = leerAbiertos().indexOf(n) !== -1;

    pararMusica();   /* por si quedó algo de una tarjeta anterior */

    guardarAbierto(n);
    ultimoFoco = document.activeElement;

    $dia.textContent = n + " de diciembre";
    $titulo.textContent = datos.titulo || "";

    /* Mensaje: cada párrafo separado por salto de línea. */
    $mensaje.innerHTML = "";
    var texto = (datos.mensaje || "").trim();
    if (texto) {
      texto.split(/\n+/).forEach(function (parrafo) {
        var p = document.createElement("p");
        p.textContent = parrafo.trim();
        $mensaje.appendChild(p);
      });
    } else {
      var vacio = document.createElement("p");
      vacio.className = "vacio";
      vacio.textContent = "(Aquí falta el mensaje de este día.)";
      $mensaje.appendChild(vacio);
    }

    /* Foto, si hay. Si el enlace falla, la tarjeta se queda sin foto. */
    if (datos.foto) {
      $img.alt = datos.titulo || ("Foto del " + n + " de diciembre");
      $img.onerror = function () { $foto.hidden = true; };
      $img.src = datos.foto;
      $foto.hidden = false;
    } else {
      $img.removeAttribute("src");
      $foto.hidden = true;
    }

    if (CONFIG.firma) {
      $firma.textContent = "— " + CONFIG.firma;
      $firma.hidden = false;
    } else {
      $firma.hidden = true;
    }

    $velo.hidden = false;
    document.body.style.overflow = "hidden";
    $cerrar.focus();

    ponerMusica(datos.musica);

    if (!yaEstaba) pintar();   // refresca contador y estado de la casilla
  }

  function cerrarTarjeta() {
    pararMusica();             /* que no siga sonando por detrás */
    $velo.hidden = true;
    document.body.style.overflow = "";
    $img.onerror = null;
    if (ultimoFoco && document.contains(ultimoFoco)) {
      ultimoFoco.focus();
    } else {
      var hoyBtn = $rejilla.querySelector(".hoy") || $rejilla.querySelector(".puerta");
      if (hoyBtn) hoyBtn.focus();
    }
  }

  $cerrar.addEventListener("click", cerrarTarjeta);
  $velo.addEventListener("click", function (e) {
    if (e.target === $velo) cerrarTarjeta();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$velo.hidden) cerrarTarjeta();
  });

  /* ---- Nieve ----------------------------------------------------------- */
  function nevar() {
    if (sinMovimiento()) return;
    var capa = document.getElementById("nieve");
    var copos = window.innerWidth < 600 ? 28 : 55;
    var formas = ["❄", "❅", "❆", "·"];
    var html = "";

    for (var i = 0; i < copos; i++) {
      var tam = (Math.random() * 10 + 6).toFixed(1);
      var dur = (Math.random() * 12 + 9).toFixed(1);
      var dem = (Math.random() * -22).toFixed(1);
      var izq = (Math.random() * 100).toFixed(2);
      var der = (Math.random() * 120 - 60).toFixed(0);
      var op  = (Math.random() * 0.45 + 0.25).toFixed(2);
      html += '<span class="copo" style="left:' + izq + 'vw;font-size:' + tam +
              'px;opacity:' + op + ';animation-duration:' + dur +
              's;animation-delay:' + dem + 's;--deriva:' + der + 'px">' +
              formas[i % formas.length] + '</span>';
    }
    capa.innerHTML = html;
  }

  /* ---- Arranque -------------------------------------------------------- */
  pintar();
  nevar();

  /* Como los regalos están desordenados, el de hoy puede quedar en una fila
     de abajo. Si no se ve al cargar, lo traemos al centro de la pantalla. */
  (function irAlDeHoy() {
    var hoyBtn = $rejilla.querySelector(".hoy");
    if (!hoyBtn) return;
    var caja = hoyBtn.getBoundingClientRect();
    var visible = caja.top >= 0 && caja.bottom <= window.innerHeight;
    if (visible) return;
    setTimeout(function () {
      hoyBtn.scrollIntoView({
        block: "center",
        behavior: sinMovimiento() ? "auto" : "smooth"
      });
    }, 420);
  })();

  /* Si la pestaña queda abierta y cambia el día, se actualiza al volver. */
  var diaVisto = diaDesbloqueado();
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && diaDesbloqueado() !== diaVisto) {
      diaVisto = diaDesbloqueado();
      pintar();
    }
  });
})();
