/* =========================================================================
   CONTENIDO DEL CALENDARIO  —  esto es lo ÚNICO que necesitas editar
   =========================================================================

   Los 25 días vienen con BORRADORES ya escritos. Funcionan tal cual, pero
   van a sonar mil veces mejor si los haces tuyos:

     - Lo que está [entre corchetes] es un hueco para un dato que solo tú
       sabes (un lugar, una fecha, un nombre). Cámbialo SIEMPRE.
     - El resto cámbialo si quieres. Una frase torcida pero tuya vale más
       que una frase perfecta que no es tuya.
     - Usa \n para separar párrafos.
     - foto: la URL de la imagen. Déjala "" si ese día no lleva foto;
       la tarjeta se ve bien igual. Arriba de cada día te dejo sugerido
       qué foto le queda.

   SOBRE LOS ENLACES DE FOTOS: tiene que ser un enlace DIRECTO a la imagen
   (termina en .jpg / .png / .webp). Los enlaces de “compartir” de Google
   Photos y Google Drive NO funcionan. Usa imgur.com o postimages.org, o
   mejor: sube las fotos a una carpeta fotos/ de este repo y pon
   foto: "fotos/01.jpg" — así nadie te las puede borrar.
   ========================================================================= */

const CONFIG = {
  // Nombre de ella: sale en el saludo de la portada.
  paraQuien: "Mi amor",

  // Tu nombre / firma: sale al final de cada tarjeta. Déjalo "" para ocultarlo.
  firma: "Christian",

  // Año en el que se regala el calendario. Antes del 1 de diciembre de este
  // año todo está cerrado; después del 25 queda todo abierto para siempre.
  anio: 2026,
};

const DIAS = {
  // Foto sugerida: la más linda que tengas de los dos juntos.
  1: {
    titulo: "Bienvenida a diciembre AMORCITOOOOOO!! ❤️❤️❤️❤️❤️",
    mensaje: "Te hice esto.\nVeinticinco días, y detrás de cada uno algo que quería decirte sin que se perdiera en un chat.\nNo puedes abrirlos todos de golpe — cada día se abre el suyo, como los calendarios de verdad. Pero lo que ya abriste se queda aquí para siempre, por si un día lo necesitas.\nNos vemos mañana.",
    foto: "",
  },

  // Foto sugerida: el lugar donde se conocieron, o la foto más antigua que tengas de ella.
  2: {
    titulo: "El día que te conocí",
    mensaje: "Vale por unos makis!!! porque ahí fue el primer lugar donde tuvimos nuestra primera cita oficial",
    foto: "",
  },

  // Foto sugerida: una donde ella esté riéndose de verdad, aunque salga “mal”.
  3: {
    titulo: "Tu risa",
    mensaje: "Hay un sonido que se me quedó grabado antes que tu nombre.\nTe ríes con todo el cuerpo, y cuando algo te da mucha risa haces [eso que hace: se tapa la cara, no puede respirar, se pone a llorar]. No tienes idea de lo que eso me hace.\nMe paso el día diciendo tonterías solo para ver si cae. Ahora ya lo sabes.",
    foto: "",
  },

  // Foto sugerida: un primer plano de ella, de esos que le gustan.
  4: {
    titulo: "Lo primero que pensé de ti",
    mensaje: "Voy a ser honesto: lo primero que pensé fue que eras guapísima.\nLo segundo, ya hablando contigo, fue “esta chica es más de lo que parece”. Y en eso no me equivoqué ni un poquito.\nLo bonito se nota en un segundo. Lo tuyo lo sigo descubriendo.",
    foto: "",
  },

  // Foto sugerida: una captura de la canción en Spotify, o de los dos en el sitio donde la escucharon.
  5: {
    titulo: "Nuestra canción",
    mensaje: "The Fate of Ophelia.\nYa no la puedo escuchar en paz. Suena en cualquier lado y me manda directo a los primeros días qe empezamos a conocernos.\nMe arruinaste una canción perfectamente normal y te lo agradezco.",
    foto: "",
    // Taylor Swift - The Fate of Ophelia (Official Music Video).
    // Canal oficial de Taylor Swift, verificado. Suena sin que se vea el vídeo.
    musica: "https://www.youtube.com/watch?v=ko70cExuzZM",
  },

  // Foto sugerida: sus manos juntas. Es de las fotos que mejor envejecen.
  6: {
    titulo: "Tus manos",
    mensaje: "Tienes las manos siempre frías. Siempre. Y siempre acaban en las mías.\nEs una de esas cosas mínimas que no le contaría a nadie porque suena a nada, y que para mí es media relación.\nQue me busques la mano sin pensarlo es lo más parecido a estar en casa.",
    foto: "",
  },

  // Foto sugerida: ella haciendo lo suyo — trabajando, estudiando, concentrada.
  7: {
    titulo: "Lo que admiro de ti",
    mensaje: "Hoy no toca romanticismo. Hoy toca la verdad.\nAdmiro cómo [lo que ella hace bien: le pone el hombro a todo, no se rinde, cuida a los suyos, sigue estudiando a pesar de todo]. Lo haces sin aplausos y sin pedir nada, y mucha gente no tiene idea de lo difícil que es eso.\nNo estoy contigo solo porque te quiero. Estoy contigo porque te respeto.",
    foto: "",
  },

  // Foto sugerida: una de la época en la que pasó.
  8: {
    titulo: "La primera vez que lo supe",
    mensaje: "No fue en una fecha bonita ni en un momento de película.\nFue [cuándo fue: un día cualquiera, una conversación a las 2 a.m., cuando me cuidaste estando enfermo]. Y en medio de eso pensé: ya está, me gusta esta persona en serio.\nNo te lo dije hasta mucho después. Me daba un miedo horrible. Mira dónde estamos.",
    foto: "",
  },

  // Foto sugerida: el sitio. Aunque sea un parque feo o una banca cualquiera.
  9: {
    titulo: "Nuestro lugar",
    mensaje: "La Morochita.\nPara el resto del mundo no es nada. Para nosotros es el lugar donde resolvemos nuestros conflictos y terminamos con un dulce sabor a confianza y amor.\nMe gusta que tengamos sitios así. Lugares normales que nadie sabe que son nuestros.",
    foto: "",
  },

  // Foto sugerida: una robada, de esas en las que ella no sabía que le tomabas foto.
  10: {
    titulo: "Tus costumbres",
    mensaje: "Hoy la lista de cosas que haces y que crees que nadie nota: 1. Sonrerir mucho (eso me gusta de ti) 2. Ser muy amable con todas las personas sin importar el problema que hayan tenido 3. Ser la chicas mas tierna de mundo.\nLas tengo todas fichadas. Son mi parte favorita de vivir cerca de ti.",
    foto: "",
  },

  // Foto sugerida: una tuya, o de los dos, de antes de estar juntos.
  11: {
    titulo: "Al fin llegoooo el 11 de diciembre, y con él, el día de la carta que más me costó escribir",
    mensaje: "Yo antes era bastante cerrado.\nNo me cambiaste a la fuerza ni me pediste que fuera otro. Simplemente estar contigo me fue sacando lo mejor sin que me diera cuenta.\nMe caigo mejor desde que estoy contigo. Eso no es poca cosa.",
    foto: "fotos/11.jpg",
    // En vez del confeti dorado, una lluvia de flores.
    efecto: "flores",
    // Contador en vivo. IMPORTANTE: cambia la hora (ahora está a medianoche)
    // por la que fue de verdad, o los minutos y segundos no significan nada.
    contador: {
      desde: "2025-10-11T00:00",
      titulo: "Llevamos juntos",
    },
  },

  // Foto sugerida: una de después, cuando ya habían salido de eso.
  12: {
    titulo: "Cuando fue difícil",
    mensaje: "Hoy quiero hablar de la parte que no se pone en Instagram.\n[Lo que pasó: esa pelea, esa distancia, ese mes malo]. La pasamos horrible, y hubo un momento en que no tenía claro cómo iba a terminar.\nY salimos. No intactos, pero salimos — y yo creo que así se sabe si algo es de verdad. No por los días fáciles, sino por los otros.\nGracias por no soltar.",
    foto: "",
  },

  // Foto sugerida: una mañana cualquiera, con cara de recién despierta. Esas son las buenas.
  13: {
    titulo: "Las mañanas contigo",
    mensaje: "Eres insoportable en las mañanas y me parece lo más tierno del mundo.\n[Lo que hace: no habla hasta el café, se tapa la cara, pide cinco minutos más y se los toma todos].\nDesayunar contigo en silencio, sin tener nada importante que decir, es más o menos todo lo que quiero de la vida.",
    foto: "",
  },

  // Foto sugerida: su lado de la cama vacío, o su taza, o algo suyo. Funciona mejor que una foto de ella.
  14: {
    titulo: "Lo que extraño cuando no estás",
    mensaje: "No es lo grande. Lo grande se aguanta.\nEs [lo pequeño: tu ruido en la casa, que me cuentes cómo te fue, tu lado de la cama, tu perfume en mi ropa]. Eso es lo que se siente raro.\nTe extraño más en las cosas chiquitas. Ahí es donde estás metida de verdad.",
    foto: "",
  },

  // Foto sugerida: la foto más ridícula que tengan juntos. Esa que ella no deja publicar.
  15: {
    titulo: "Nuestra tontería",
    mensaje: "[El chiste interno. La frase que dicen solo ustedes. Esa cosa absurda que nadie más entendería.]\nLlevamos [cuánto tiempo] con esto y todavía nos da risa.\nTener un idioma propio con alguien es un lujo. Ya ni me acuerdo de cómo empezó.",
    foto: "",
  },

  // Foto sugerida: una de ella con su familia, con sus amigas, o cuidando a alguien.
  16: {
    titulo: "Tu manera de querer",
    mensaje: "Quieres de una forma muy tuya: [cómo lo hace: preguntando, cocinando, acordándose de todo, apareciendo sin que nadie te lo pida].\nTe fijas en cosas que a la mayoría se le pasan de largo. Yo lo veo con [alguien: tu mamá, tus amigas, tu hermana] y lo veo conmigo.\nQuerer así es un talento. Espero estar aprendiendo.",
    foto: "",
  },

  // Foto sugerida: ninguna. Este día funciona mejor solo con el texto.
  17: {
    titulo: "Algo que no te he dicho",
    mensaje: "[Lo que nunca le dijiste. Puede ser un miedo, un agradecimiento, una vez que te salvó sin saberlo, algo que te callaste por vergüenza.]\nLlevaba tiempo queriendo decírtelo y nunca encontraba el momento.\nSupongo que para esto también sirve un calendario.",
    foto: "",
  },

  // Foto sugerida: ella en algo relacionado con eso que quiere lograr.
  18: {
    titulo: "Tus sueños",
    mensaje: "Quiero que [su sueño: termines eso, te atrevas con aquello, llegues a donde quieres llegar].\nY no lo digo por decir: te he visto de cerca y sé de lo que eres capaz. Las dudas que tienes sobre ti no cuadran con lo que yo veo.\nSi algún día no te crees, me preguntas a mí. Yo tengo los datos.",
    foto: "",
  },

  // Foto sugerida: una del sitio al que quieren ir. Es lindo tener una foto del futuro.
  19: {
    titulo: "El viaje que nos falta",
    mensaje: "[El lugar].\nLo venimos diciendo desde [cuándo] y seguimos sin ir. Este año lo armamos — con fechas, no con ganas.\nPero que quede claro: contigo también la paso bien quedándonos en casa sin hacer nada. El viaje es una excusa.",
    foto: "",
  },

  // Foto sugerida: la comida. O los dos comiendo. Nadie se arrepiente de esas fotos.
  20: {
    titulo: "Comer contigo",
    mensaje: "[El plato, el sitio, esa vez que cocinaron juntos y salió mal].\nComer contigo es de mis cosas favoritas y es rarísimo lo poco que se habla de eso. Hablas con la boca llena, me robas de mi plato y yo te dejo.\nQue hoy te den ganas de algo rico. Avísame y lo conseguimos.",
    foto: "",
  },

  // Foto sugerida: una de los dos reciente. Para que vea el antes y el ahora.
  21: {
    titulo: "Lo que aprendí de ti",
    mensaje: "Me enseñaste [qué: a pedir perdón primero, a no guardarme las cosas, a no tomarme todo tan a pecho, a tener paciencia].\nNo me diste ninguna lección. Solo te vi hacerlo durante un tiempo largo hasta que se me pegó.\nSoy una versión mejor de mí por haberte conocido. Literalmente.",
    foto: "",
  },

  // Foto sugerida: una donde los dos se vean tranquilos. Sin poses.
  22: {
    titulo: "Gracias",
    mensaje: "Gracias por [lo concreto: aguantarme cuando ando insoportable, cuidarme sin que lo pida, esperar, quedarte].\nSé que no siempre te lo digo y sé que no siempre soy fácil. Hoy te lo digo por escrito, que es más difícil de negar.\nGracias por elegirme un día y por seguir eligiéndome.",
    foto: "",
  },

  // Foto sugerida: una donde se vean mayores, dormidos, o cómodos. Algo que parezca futuro.
  23: {
    titulo: "Dentro de diez años",
    mensaje: "Te pienso en [dónde: una casa con perro, otra ciudad, la misma cocina pero nuestra]. Discutiendo por tonterías. Riéndonos de lo mismo que ahora.\nNo me imagino nada muy espectacular, y creo que eso es lo bueno: lo que quiero contigo es normal y es largo.\nFalta mucho. Vamos bien.",
    foto: "",
  },

  // Foto sugerida: una de una Navidad anterior juntos, o del árbol de este año.
  24: {
    titulo: "Nochebuena",
    mensaje: "Veinticuatro días y llegamos.\nDe todo lo que podía pasarme en [el año], lo mejor fue [esto: seguir contigo, ese momento concreto, lo que lograron juntos].\nDisfruta hoy con los tuyos, come demasiado, abrázalos. Y a medianoche, acuérdate de que alguien se pasó un buen rato armándote esto solo para verte la cara mañana.\nQueda uno. Es el bueno.",
    foto: "",
  },

  // Foto sugerida: la mejor que tengas. La que elegirías para enmarcar.
  25: {
    titulo: "Feliz Navidad",
    mensaje: "Te amo.\nNo tenía ningún truco guardado para el último día. Es eso, y es todo, y es suficiente.\nGracias por estos veinticinco días y por los que llevamos. Que esta no sea ni de lejos la última Navidad que pasemos juntos.\nFeliz Navidad, mi amor. Ya puedes volver a abrir cualquier día que quieras.",
    foto: "",
  },
};
