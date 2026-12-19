// Pre-registro de la Red Comunitaria de Talleres Digitales.
// Todo se opera con teclado: el elemento <dialog> nativo atrapa el foco,
// se cierra con Escape y devuelve el foco al botón que lo abrió.

(function () {
  "use strict";

  const dialogo = document.getElementById("dialogo-preregistro");
  const formulario = document.getElementById("form-preregistro");
  const confirmacion = document.getElementById("confirmacion");
  const estado = document.getElementById("estado-formulario");
  const textoConfirmacion = document.getElementById("texto-confirmacion");
  const tituloConfirmacion = document.getElementById("titulo-confirmacion");
  const botonesAbrir = document.querySelectorAll("[data-abrir-dialogo]");
  const botonesCerrar = dialogo.querySelectorAll("[data-cerrar-dialogo]");

  let botonOrigen = null;

  const reglas = [
    {
      nombre: "nombre",
      obtener: () => formulario.elements.nombre,
      error: document.getElementById("error-nombre"),
      validar(campo) {
        const valor = campo.value.trim();
        if (valor === "") return "Escribe un nombre o apodo.";
        if (valor.length < 2) return "El nombre o apodo debe tener al menos 2 caracteres.";
        if (!/^[\p{L}\p{M} .'-]+$/u.test(valor)) return "Usa solo letras, espacios, puntos o guiones.";
        return "";
      },
    },
    {
      nombre: "taller",
      obtener: () => formulario.elements.taller,
      error: document.getElementById("error-taller"),
      validar: (campo) => (campo.value === "" ? "Elige un taller." : ""),
    },
    {
      nombre: "sede",
      obtener: () => formulario.elements.sede,
      error: document.getElementById("error-sede"),
      validar: (campo) => (campo.value === "" ? "Elige una sede." : ""),
    },
    {
      nombre: "horario",
      obtener: () => formulario.querySelector("input[name='horario']:checked"),
      foco: () => formulario.querySelector("input[name='horario']"),
      error: document.getElementById("error-horario"),
      validar: (campo) => (campo ? "" : "Elige un horario preferido."),
    },
  ];

  function marcar(regla, mensaje) {
    regla.error.textContent = mensaje;
    const campo = regla.obtener();
    if (regla.nombre === "horario") {
      formulario.querySelectorAll("input[name='horario']").forEach((r) => {
        if (mensaje) r.setAttribute("aria-invalid", "true");
        else r.removeAttribute("aria-invalid");
      });
    } else if (campo) {
      if (mensaje) campo.setAttribute("aria-invalid", "true");
      else campo.removeAttribute("aria-invalid");
    }
  }

  function limpiar() {
    formulario.reset();
    reglas.forEach((regla) => marcar(regla, ""));
    estado.textContent = "";
    estado.classList.remove("formulario__estado--error");
    formulario.hidden = false;
    confirmacion.hidden = true;
  }

  function abrir(evento) {
    botonOrigen = evento.currentTarget;
    limpiar();
    if (typeof dialogo.showModal === "function") {
      dialogo.showModal();
    } else {
      dialogo.setAttribute("open", "");
    }
    formulario.elements.nombre.focus();
  }

  function cerrar() {
    if (typeof dialogo.close === "function") dialogo.close();
    else dialogo.removeAttribute("open");
  }

  botonesAbrir.forEach((boton) => boton.addEventListener("click", abrir));
  botonesCerrar.forEach((boton) => boton.addEventListener("click", cerrar));

  // Refuerzo del foco: si Tab llega al final del diálogo, vuelve al inicio (y al revés con Shift+Tab).
  dialogo.addEventListener("keydown", (evento) => {
    if (evento.key !== "Tab") return;
    const visibles = Array.from(
      dialogo.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")
    ).filter((el) => !el.disabled && el.tabIndex >= 0 && el.offsetParent !== null);
    if (visibles.length === 0) return;
    const primero = visibles[0];
    const ultimo = visibles[visibles.length - 1];
    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  });

  // Al cerrar (botón, Cancelar o Escape) el foco vuelve al botón que abrió el diálogo.
  dialogo.addEventListener("close", () => {
    if (botonOrigen) botonOrigen.focus();
  });

  // Clic en el fondo oscuro cierra el diálogo.
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) cerrar();
  });

  // Revalidar un campo cuando la persona lo corrige.
  formulario.addEventListener("input", (evento) => {
    const regla = reglas.find((r) => r.nombre === evento.target.name);
    if (regla && regla.error.textContent) marcar(regla, regla.validar(regla.obtener()));
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    let primeroInvalido = null;
    let errores = 0;

    reglas.forEach((regla) => {
      const mensaje = regla.validar(regla.obtener());
      marcar(regla, mensaje);
      if (mensaje) {
        errores += 1;
        if (!primeroInvalido) primeroInvalido = regla.foco ? regla.foco() : regla.obtener();
      }
    });

    if (errores > 0) {
      estado.textContent =
        errores === 1
          ? "Hay 1 campo por revisar."
          : "Hay " + errores + " campos por revisar.";
      estado.classList.add("formulario__estado--error");
      if (primeroInvalido) primeroInvalido.focus();
      return;
    }

    const datos = new FormData(formulario);
    textoConfirmacion.textContent =
      "Gracias, " + String(datos.get("nombre")).trim() + ". Apartamos tu lugar en «" +
      datos.get("taller") + "» en la sede " + datos.get("sede") +
      ", en horario de " + String(datos.get("horario")).toLowerCase() + ".";
    estado.textContent = "";
    formulario.hidden = true;
    confirmacion.hidden = false;
    tituloConfirmacion.focus();
  });
})();
