/* =========================================================================
   PARA YANIN — script.js
   -------------------------------------------------------------------------
   Todo el código está organizado por escenas y comentado en español.
   Las únicas variables que normalmente necesitas tocar están marcadas
   con "EDITA AQUÍ".
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =======================================================================
     UTILIDAD: generar estrellas en un contenedor dado
     ======================================================================= */
  function generarEstrellas(contenedor, cantidad = 60) {
    if (!contenedor) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cantidad; i++) {
      const estrella = document.createElement('span');
      estrella.className = 'estrella';
      const tam = Math.random() * 2.5 + 1;
      estrella.style.width = `${tam}px`;
      estrella.style.height = `${tam}px`;
      estrella.style.top = `${Math.random() * 100}%`;
      estrella.style.left = `${Math.random() * 100}%`;
      estrella.style.animationDelay = `${Math.random() * 3}s`;
      estrella.style.animationDuration = `${2 + Math.random() * 3}s`;
      frag.appendChild(estrella);
    }
    contenedor.appendChild(frag);
  }
  generarEstrellas(document.getElementById('loader-estrellas'), 80);
  generarEstrellas(document.getElementById('hero-estrellas'), 100);
  generarEstrellas(document.getElementById('final-estrellas'), 100);

  /* =======================================================================
     UTILIDAD: corazones flotando ambientales
     ======================================================================= */
  function generarCorazonesFlotantes(contenedor, cantidad) {
    if (!contenedor) return;
    for (let i = 0; i < cantidad; i++) {
      const corazon = document.createElement('img');
      corazon.src = 'img/heart.svg';
      corazon.alt = '';
      corazon.className = 'corazon-flotante';
      corazon.style.left = `${Math.random() * 100}%`;
      corazon.style.animationDuration = `${6 + Math.random() * 6}s`;
      corazon.style.animationDelay = `${Math.random() * 6}s`;
      corazon.style.width = `${12 + Math.random() * 14}px`;
      contenedor.appendChild(corazon);
    }
  }
  generarCorazonesFlotantes(document.getElementById('loader-estrellas'), 8);
  generarCorazonesFlotantes(document.getElementById('hero-estrellas'), 10);

  /* =======================================================================
     ESCENA 1 — PANTALLA DE CARGA
     ======================================================================= */
  const loader = document.getElementById('loader');
  const barra = document.getElementById('loader-barra');
  let progreso = 0;
  const intervaloCarga = setInterval(() => {
    // Avance no lineal para que se sienta más natural
    progreso += Math.random() * 18 + 4;
    if (progreso >= 100) {
      progreso = 100;
      clearInterval(intervaloCarga);
      setTimeout(() => {
        loader.classList.add('oculto');
        document.body.style.overflow = 'auto';
      }, 400);
    }
    barra.style.width = `${progreso}%`;
  }, 260);

  // Bloquea el scroll mientras carga
  document.body.style.overflow = 'hidden';

  /* =======================================================================
     ESCENA 2 — HERO: botón "Comenzar nuestra historia"
     ======================================================================= */
  const btnComenzar = document.getElementById('btn-comenzar');
  btnComenzar.addEventListener('click', () => {
    document.getElementById('carta-seccion').scrollIntoView({ behavior: 'smooth' });
  });

  /* =======================================================================
     SCROLL REVEAL — aparición de secciones al hacer scroll
     ======================================================================= */
  const elementosRevelados = document.querySelectorAll('.reveal, .reveal-zoom');
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        // Pequeño retraso escalonado para elementos dentro de una misma grilla
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  elementosRevelados.forEach((el) => observador.observe(el));

  /* =======================================================================
     ESCENA 3 — CARTA: efecto máquina de escribir
     ======================================================================= */
  const cartaTexto = document.getElementById('carta-texto');
  const cartaReveal = document.getElementById('carta-reveal');
  let cartaEscrita = false;

  function escribirCarta() {
    if (cartaEscrita) return;
    cartaEscrita = true;
    const textoCompleto = cartaTexto.dataset.texto;
    cartaTexto.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'carta-cursor';
    let i = 0;
    function escribirLetra() {
      if (i < textoCompleto.length) {
        cartaTexto.textContent = textoCompleto.slice(0, i + 1);
        cartaTexto.appendChild(cursor);
        i++;
        // Ligera variación de velocidad para sensación más orgánica
        setTimeout(escribirLetra, 18 + Math.random() * 22);
      } else {
        cursor.remove();
      }
    }
    escribirLetra();
  }

  const observadorCarta = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        setTimeout(escribirCarta, 500);
        observadorCarta.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.4 });
  observadorCarta.observe(cartaReveal);

  /* =======================================================================
     ESCENA 5 — GALERÍA: lightbox
     ======================================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCerrar = document.getElementById('lightbox-cerrar');

  document.querySelectorAll('.polaroid').forEach((polaroid) => {
    polaroid.addEventListener('click', () => {
      lightboxImg.src = polaroid.dataset.full;
      lightboxImg.alt = polaroid.querySelector('img').alt;
      lightbox.classList.add('activo');
    });
  });

  function cerrarLightbox() {
    lightbox.classList.remove('activo');
  }
  lightboxCerrar.addEventListener('click', cerrarLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) cerrarLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarLightbox();
  });

  /* =======================================================================
     ESCENA 8 — CONTADOR (años, meses, días, horas, minutos, segundos)
     ======================================================================= */
  // ---------------------------------------------------------------------
  // EDITA AQUÍ: cambia esta fecha por la fecha especial de ustedes
  // Formato: 'AAAA-MM-DDTHH:MM:SS'
  // ---------------------------------------------------------------------
  const FECHA_INICIO = new Date('2024-01-01T00:00:00');

  const elAnios = document.getElementById('c-anios');
  const elMeses = document.getElementById('c-meses');
  const elDias = document.getElementById('c-dias');
  const elHoras = document.getElementById('c-horas');
  const elMinutos = document.getElementById('c-minutos');
  const elSegundos = document.getElementById('c-segundos');

  function actualizarContador() {
    const ahora = new Date();
    let anios = ahora.getFullYear() - FECHA_INICIO.getFullYear();
    let meses = ahora.getMonth() - FECHA_INICIO.getMonth();
    let dias = ahora.getDate() - FECHA_INICIO.getDate();
    let horas = ahora.getHours() - FECHA_INICIO.getHours();
    let minutos = ahora.getMinutes() - FECHA_INICIO.getMinutes();
    let segundos = ahora.getSeconds() - FECHA_INICIO.getSeconds();

    if (segundos < 0) { segundos += 60; minutos--; }
    if (minutos < 0) { minutos += 60; horas--; }
    if (horas < 0) { horas += 24; dias--; }
    if (dias < 0) {
      const diasMesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
      dias += diasMesAnterior;
      meses--;
    }
    if (meses < 0) { meses += 12; anios--; }

    elAnios.textContent = Math.max(anios, 0);
    elMeses.textContent = Math.max(meses, 0);
    elDias.textContent = Math.max(dias, 0);
    elHoras.textContent = String(Math.max(horas, 0)).padStart(2, '0');
    elMinutos.textContent = String(Math.max(minutos, 0)).padStart(2, '0');
    elSegundos.textContent = String(Math.max(segundos, 0)).padStart(2, '0');
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);

  /* =======================================================================
     ESCENA 9 — REPRODUCTOR DE MÚSICA
     ======================================================================= */
  const audio = document.getElementById('audio');
  const btnPlay = document.getElementById('btn-play');
  const iconoPlay = document.getElementById('icono-play');
  const volumen = document.getElementById('volumen');
  const reproductor = document.getElementById('reproductor');

  audio.volume = parseFloat(volumen.value);

  btnPlay.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => {
        // Si el navegador bloquea la reproducción automática o el archivo
        // aún no fue reemplazado, no rompemos la experiencia.
        console.warn('No se pudo reproducir la música. Verifica music/song.mp3');
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => {
    iconoPlay.textContent = '❚❚';
    reproductor.classList.add('reproduciendo');
  });
  audio.addEventListener('pause', () => {
    iconoPlay.textContent = '▶';
    reproductor.classList.remove('reproduciendo');
  });
  volumen.addEventListener('input', () => {
    audio.volume = parseFloat(volumen.value);
  });

  /* =======================================================================
     ESCENA 10 — CAJA SORPRESA
     ======================================================================= */
  const cajaContenedor = document.getElementById('caja-contenedor');
  cajaContenedor.addEventListener('click', () => {
    cajaContenedor.classList.toggle('abierta');
    if (cajaContenedor.classList.contains('abierta')) {
      lanzarCorazonesDesdeCaja();
    }
  });

  function lanzarCorazonesDesdeCaja() {
    const rect = cajaContenedor.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const corazon = document.createElement('img');
      corazon.src = 'img/heart.svg';
      corazon.alt = '';
      corazon.style.position = 'fixed';
      corazon.style.left = `${rect.left + rect.width / 2}px`;
      corazon.style.top = `${rect.top}px`;
      corazon.style.width = `${14 + Math.random() * 16}px`;
      corazon.style.pointerEvents = 'none';
      corazon.style.zIndex = 600;
      corazon.style.transition = 'transform 1.2s cubic-bezier(.19,1,.22,1), opacity 1.2s ease';
      document.body.appendChild(corazon);

      const angulo = (Math.random() - 0.5) * 300;
      const distancia = 80 + Math.random() * 140;
      requestAnimationFrame(() => {
        corazon.style.transform = `translate(${angulo}px, -${distancia}px) rotate(${(Math.random() - 0.5) * 180}deg)`;
        corazon.style.opacity = '0';
      });
      setTimeout(() => corazon.remove(), 1300);
    }
  }

  /* =======================================================================
     ESCENA 11 — MENSAJE FINAL: confeti
     ======================================================================= */
  const contenedorConfeti = document.getElementById('final-confeti');
  const coloresConfeti = ['#F6C9DA', '#FBE8AE', '#C3E6F2', '#E7B65C', '#FFFDF8'];

  function generarConfeti() {
    if (!contenedorConfeti) return;
    for (let i = 0; i < 70; i++) {
      const pieza = document.createElement('span');
      pieza.className = 'confeti';
      pieza.style.left = `${Math.random() * 100}%`;
      pieza.style.background = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
      pieza.style.animationDuration = `${4 + Math.random() * 4}s`;
      pieza.style.animationDelay = `${Math.random() * 5}s`;
      pieza.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      contenedorConfeti.appendChild(pieza);
    }
  }

  const observadorFinal = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        generarConfeti();
        observadorFinal.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.3 });
  observadorFinal.observe(document.getElementById('final-seccion'));

  /* =======================================================================
     PÉTALOS CAYENDO — efecto ambiental global y sutil
     ======================================================================= */
  function generarPetalo() {
    const petalo = document.createElement('img');
    petalo.src = 'img/flower.svg';
    petalo.alt = '';
    petalo.className = 'petalo';
    petalo.style.left = `${Math.random() * 100}%`;
    petalo.style.setProperty('--deriva', `${(Math.random() - 0.5) * 120}px`);
    petalo.style.animationDuration = `${10 + Math.random() * 8}s`;
    petalo.style.opacity = String(0.4 + Math.random() * 0.4);
    document.body.appendChild(petalo);
    setTimeout(() => petalo.remove(), 19000);
  }
  // Un pétalo cada pocos segundos: sutil, no invasivo
  setInterval(generarPetalo, 3500);

});
