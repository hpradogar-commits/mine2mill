/* ==========================================================
   MINE2MILL - Interacciones (main.js)
   Uso JavaScript "vanilla" (sin librerias) para casi todo, y
   jQuery para un par de efectos (el acordeon y el scroll suave).
   ========================================================== */

/* =======================================================
   PARTE 1: JAVASCRIPT VANILLA
   ======================================================= */
document.addEventListener("DOMContentLoaded", function () {

  /* 1. Poner el año actual en el pie de pagina */
  document.querySelectorAll(".anio").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* 2. Boton "volver arriba": aparece al bajar y sube la pagina al dar clic */
  var btn = document.getElementById("btnArriba");
  if (btn) {
    window.addEventListener("scroll", function () {
      btn.classList.toggle("visible", window.scrollY > 400);
    });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 3. Revelar elementos al hacer scroll (les agrega la clase "visible") */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (i) { obs.observe(i); });
  } else {
    items.forEach(function (i) { i.classList.add("visible"); });
  }

  /* 4. Numeros que cuentan desde 0 (estadisticas) */
  var contadores = document.querySelectorAll("[data-contar]");
  if (contadores.length) {
    var obsC = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var meta = parseInt(el.getAttribute("data-contar"), 10);
        var actual = 0;
        var paso = Math.max(1, Math.ceil(meta / 60));
        var t = setInterval(function () {
          actual += paso;
          if (actual >= meta) { actual = meta; clearInterval(t); }
          el.textContent = actual.toLocaleString("es-PE");
        }, 25);
        obsC.unobserve(el);
      });
    }, { threshold: 0.5 });
    contadores.forEach(function (c) { obsC.observe(c); });
  }

  /* 5. Filtro del catalogo de servicios por categoria */
  var filtros = document.querySelectorAll(".btn-filtro");
  var servicios = document.querySelectorAll(".item-servicio");
  filtros.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filtro");
      filtros.forEach(function (x) { x.classList.remove("activo"); });
      f.classList.add("activo");
      servicios.forEach(function (p) {
        var coincide = cat === "todos" || p.getAttribute("data-categoria") === cat;
        p.classList.toggle("oculto", !coincide);
      });
    });
  });

  /* 6. Validacion del formulario de contacto (estilo Bootstrap) */
  var form = document.getElementById("formContacto");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      form.classList.add("was-validated");
      var msg = document.getElementById("mensajeForm");
      if (form.checkValidity()) {
        var nombre = document.getElementById("nombre").value.trim();
        msg.innerHTML =
          '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
          '<strong>¡Gracias, ' + nombre + '!</strong> Recibimos tu mensaje y te responderemos pronto.' +
          '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button></div>';
        form.reset();
        form.classList.remove("was-validated");
      } else {
        msg.innerHTML = '<div class="alert alert-danger" role="alert">Revisa los campos marcados antes de enviar.</div>';
      }
    });
  }

  /* 7. Marcar en el menu la pagina en la que estoy */
  var pagina = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-m2m .nav-link").forEach(function (a) {
    if (a.getAttribute("href") === pagina) a.classList.add("active");
  });
});

/* =======================================================
   PARTE 2: jQUERY (visto en la clase de animaciones)
   jQuery debe cargarse ANTES que este archivo en el HTML.
   ======================================================= */
if (window.jQuery) {
  jQuery(function ($) {

    /* 8. Acordeon de preguntas frecuentes: la respuesta se abre y cierra
          suavecito con slideToggle (una funcion tipica de jQuery) */
    $(".faq-pregunta").on("click", function () {
      $(this).parent().toggleClass("abierto");
      $(this).next(".faq-respuesta").slideToggle(250);
    });

    /* 9. Scroll suave a las secciones cuando el enlace empieza con # */
    $('a[href^="#"]').on("click", function (e) {
      var destino = $(this).attr("href");
      if (destino.length > 1 && $(destino).length) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: $(destino).offset().top - 70 }, 500);
      }
    });

    /* 10. Al cargar la pagina, el contenido principal aparece con un fade */
    $("main").hide().fadeIn(600);
  });
}
