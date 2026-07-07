=============================================================
 PARA YANIN — Guía rápida de uso
=============================================================

Este proyecto es una página web romántica interactiva, hecha
solo con HTML, CSS y JavaScript puro (sin frameworks). Funciona
simplemente abriendo el archivo index.html.

-------------------------------------------------------------
1. CÓMO ABRIR EL PROYECTO
-------------------------------------------------------------
- Doble clic en index.html y se abrirá en tu navegador.
- También puedes arrastrar el archivo a Chrome, Edge o Firefox.

Nota sobre la música y las fuentes: la página descarga las
tipografías (Fraunces, Caveat, Quicksand) desde Google Fonts,
así que necesitas conexión a internet la primera vez para que
se vean exactamente como en el diseño. Si no hay internet, el
sitio sigue funcionando con una tipografía de respaldo.

-------------------------------------------------------------
2. CÓMO CAMBIAR LAS IMÁGENES / FOTOS
-------------------------------------------------------------
Dentro de la carpeta img/ encontrarás:

  - photo1.svg, photo2.svg, photo3.svg, photo4.svg
    -> Son marcadores de posición (placeholders) para la galería.
       Reemplázalos por tus propias fotos. Puedes:
         a) Usar el mismo nombre (photo1.svg) pero con TU imagen
            en formato .jpg/.png, y luego cambiar la extensión
            en el atributo "src" dentro de index.html
            (busca la sección "ESCENA 5 — GALERÍA"), o
         b) Simplemente sobrescribir el archivo con tu foto,
            manteniendo el mismo nombre y extensión.

  - moon.svg, heart.svg, flower.svg, puppy.svg, bird.svg
    -> Son ilustraciones originales creadas para este proyecto
       (una lunita, corazones, pétalos y una mascota tipo
       cachorrito/pajarito inspirada en la ternura de los cómics
       clásicos, pero con un diseño propio). No son artwork con
       derechos de autor de terceros. Si tú tienes tus propias
       imágenes con licencia de Snoopy/Woodstock y quieres
       usarlas en su lugar, solo reemplaza estos archivos
       (recuerda actualizar la extensión en index.html si usas
       .png o .jpg en vez de .svg).

  - hero-bg: el fondo del inicio (cielo, luna, nubes y estrellas)
    está hecho completamente con CSS y JavaScript, no necesita
    ningún archivo de imagen. Así es más fácil de editar: cambia
    los colores en las variables de style.css.

-------------------------------------------------------------
3. CÓMO CAMBIAR LOS TEXTOS
-------------------------------------------------------------
Todos los textos están directamente en index.html, buscando
por escena:

  - "ESCENA 3 — LA CARTA": edita el atributo data-texto del
    elemento <p class="carta-texto" ...> con el mensaje que
    quieras que se escriba con efecto de máquina de escribir.

  - "ESCENA 4 — NUESTRA HISTORIA": cada bloque
    <div class="timeline-item"> es un momento de la línea de
    tiempo. Copia y pega el bloque para agregar más momentos.

  - "ESCENA 6 — RAZONES POR LAS QUE TE AMO": cada
    <div class="razon-card"> es una tarjeta. Cambia el emoji y
    el texto, o agrega más tarjetas copiando el mismo bloque.

  - "ESCENA 7 — MASCOTA": cambia las frases dentro de
    <p class="mascota-frase">.

  - "ESCENA 11 — MENSAJE FINAL": edita el texto dentro de
    <h2 class="final-titulo"> y <p class="final-subtitulo">.

-------------------------------------------------------------
4. CÓMO CAMBIAR LOS COLORES
-------------------------------------------------------------
Abre style.css y busca el bloque ":root" al principio del
archivo. Ahí están todas las variables de color con nombres en
español (--rosa-pastel, --azul-noche, etc.). Cambia el valor
hexadecimal y se actualiza toda la página automáticamente.

-------------------------------------------------------------
5. CÓMO CAMBIAR LA MÚSICA
-------------------------------------------------------------
- Ve a la carpeta music/
- Reemplaza el archivo song.mp3 por tu canción (debe llamarse
  exactamente "song.mp3", o si usas otro nombre, actualiza el
  atributo "src" del elemento <audio> al final de index.html).
- El archivo song.mp3 incluido es solo un marcador de posición
  silencioso, para que el reproductor funcione desde el primer
  momento sin errores.

Por temas de derechos de autor, no se incluye ninguna canción
con copyright: agrega tú la canción que ya tengas con los
permisos correspondientes (por ejemplo, una canción propia,
libre de derechos, o con la licencia adecuada).

-------------------------------------------------------------
6. CÓMO CAMBIAR LA FECHA DEL CONTADOR
-------------------------------------------------------------
Abre script.js y busca esta línea (sección "ESCENA 8"):

    const FECHA_INICIO = new Date('2024-01-01T00:00:00');

Cambia la fecha y hora por la fecha especial de ustedes, con el
formato 'AAAA-MM-DDTHH:MM:SS'. Por ejemplo, para el 14 de
febrero de 2024 a las 8:30pm:

    const FECHA_INICIO = new Date('2024-02-14T20:30:00');

-------------------------------------------------------------
7. CÓMO SUBIRLO GRATIS A GITHUB PAGES
-------------------------------------------------------------
1. Crea una cuenta gratuita en https://github.com si no tienes.
2. Crea un nuevo repositorio (por ejemplo "para-yanin").
3. Sube todos los archivos de esta carpeta (index.html,
   style.css, script.js, img/, music/) al repositorio.
4. Ve a Settings > Pages dentro del repositorio.
5. En "Source", selecciona la rama "main" y la carpeta "/root".
6. Guarda. En un par de minutos tu página estará disponible en:
   https://TU-USUARIO.github.io/para-yanin/

-------------------------------------------------------------
8. CÓMO SUBIRLO GRATIS A VERCEL
-------------------------------------------------------------
1. Crea una cuenta gratuita en https://vercel.com
   (puedes entrar directamente con tu cuenta de GitHub).
2. Sube este proyecto a un repositorio de GitHub (ver paso 7).
3. En Vercel, haz clic en "Add New… > Project".
4. Selecciona el repositorio que subiste.
5. Como es un proyecto estático (sin framework), Vercel lo
   detecta automáticamente. Solo haz clic en "Deploy".
6. En menos de un minuto tendrás un link público como:
   https://para-yanin.vercel.app

-------------------------------------------------------------
9. ESTRUCTURA DE ARCHIVOS
-------------------------------------------------------------
ParaYanin/
├── index.html          -> Estructura de las 11 escenas
├── style.css            -> Colores, tipografías y animaciones
├── script.js             -> Toda la interactividad
├── img/                  -> Ilustraciones y fotos
├── music/                -> Canción de fondo
└── README.txt            -> Este archivo

¡Espero que a Yanin le encante! ❤️
