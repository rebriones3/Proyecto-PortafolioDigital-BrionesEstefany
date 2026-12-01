// ==========================================================================
// PORTAFOLIO — JavaScript principal
// Vite carga este archivo y también los estilos (style.css).
// ==========================================================================
import "./style.css";

const reduceMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Año del pie de página ----------
document.getElementById("anio").textContent = new Date().getFullYear();

// ---------- Modo oscuro ----------
const botonTema = document.getElementById("boton-tema");
function actualizarEtiquetaTema() {
  const oscuro = document.documentElement.classList.contains("dark");
  botonTema.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
}
actualizarEtiquetaTema();

botonTema.addEventListener("click", () => {
  const cambiar = () => {
    const oscuro = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    } catch {}
    actualizarEtiquetaTema();
  };
  // View Transitions API: cambio de tema con un fundido suave (si el navegador lo soporta)
  if (document.startViewTransition && !reduceMovimiento) {
    document.startViewTransition(cambiar);
  } else {
    cambiar();
  }
});

// ---------- Menú en celular ----------
const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu-principal");

function cerrarMenu() {
  menu.removeAttribute("data-abierto");
  botonMenu.setAttribute("aria-expanded", "false");
}
botonMenu.addEventListener("click", () => {
  const abierto = menu.toggleAttribute("data-abierto");
  botonMenu.setAttribute("aria-expanded", String(abierto));
});
menu.querySelectorAll("a").forEach((enlace) => enlace.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", (e) => e.key === "Escape" && cerrarMenu());

// ---------- Animación al hacer scroll (respaldo) ----------
// Los navegadores modernos lo hacen solo con CSS (ver style.css).
if (!CSS.supports("animation-timeline: view()") && !reduceMovimiento) {
  document.documentElement.classList.add("js-reveal");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => observador.observe(el));
}

// ---------- Carrusel de la galería ----------
document.querySelectorAll("[data-carrusel]").forEach((carrusel) => {
  const pista = carrusel.querySelector("[data-pista]");
  const slides = [...pista.children];
  const contenedorPuntos = carrusel.querySelector("[data-puntos]");
  let actual = 0;

  // Crear un puntito por cada foto/video
  const puntos = slides.map((_, i) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className =
      "size-2.5 rounded-full bg-white/60 transition-all aria-[current=true]:w-6 aria-[current=true]:bg-rosa-300";
    punto.setAttribute("aria-label", `Ir a la foto ${i + 1}`);
    punto.addEventListener("click", () => irA(i));
    contenedorPuntos.append(punto);
    return punto;
  });

  function irA(i) {
    const total = slides.length;
    const destino = (i + total) % total;
    pista.scrollTo({ left: slides[destino].offsetLeft, behavior: reduceMovimiento ? "auto" : "smooth" });
  }

  carrusel.querySelector("[data-anterior]").addEventListener("click", () => irA(actual - 1));
  carrusel.querySelector("[data-siguiente]").addEventListener("click", () => irA(actual + 1));

  // Saber qué slide se está viendo (también al deslizar con el dedo)
  const visible = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const video = entrada.target.querySelector("video");
        if (entrada.isIntersecting) {
          actual = slides.indexOf(entrada.target);
          puntos.forEach((p, i) => p.setAttribute("aria-current", String(i === actual)));
          video?.play().catch(() => {}); // el video solo se reproduce cuando se ve
        } else {
          video?.pause();
        }
      });
    },
    { root: pista, threshold: 0.6 },
  );
  slides.forEach((slide) => visible.observe(slide));

  // Navegar con las flechas del teclado
  carrusel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") irA(actual + 1);
    if (e.key === "ArrowLeft") irA(actual - 1);
  });

  // Avance automático cada 5 s (se pausa al pasar el mouse o tocar)
  if (!reduceMovimiento) {
    let pausado = false;
    carrusel.addEventListener("pointerenter", () => (pausado = true));
    carrusel.addEventListener("pointerleave", () => (pausado = false));
    carrusel.addEventListener("focusin", () => (pausado = true));
    carrusel.addEventListener("focusout", () => (pausado = false));
    setInterval(() => {
      const enPantalla = carrusel.getBoundingClientRect().top < innerHeight;
      if (!pausado && enPantalla && !document.hidden) irA(actual + 1);
    }, 5000);
  }
});
