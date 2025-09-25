/**
 * @file Script principal para la página de Deli-K-tessen.
 * @description Este archivo gestiona la inicialización de librerías, la renderización dinámica de productos,
 * el sistema de filtrado por categorías y la validación del formulario de sugerencias.
 */

// ==========================================================================
// INICIALIZACIÓN DE LIBRERÍAS Y LÓGICA PRINCIPAL
// ==========================================================================

/**
 * Se ejecuta cuando el contenido del DOM ha sido completamente cargado y parseado.
 * Inicializa la librería AOS, la librería Lightbox2 y la lógica principal de la tienda.
 * 
 * @event DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', function () {
  AOS.init({
    duration: 800, // Duración de la animación en milisegundos.
    once: true // La animación solo ocurre una vez.
  });

  lightbox.option({
    resizeDuration: 200,
    wrapAround: true, // Permite navegación circular entre imágenes.
    showImageNumberLabel: false // Oculta el contador de imágenes.
  });

  inicializarTienda();
});

// ==========================================================================
// DEFINICIÓN DE DATOS
// ==========================================================================

/**
 * Estructura que representa un postre dentro de la tienda.
 * @typedef {Object} Postre
 * @property {string} nombre - Nombre del postre.
 * @property {number} precio - Precio del postre en pesos colombianos.
 * @property {string} categoria - Categoría a la que pertenece (por ejemplo, "Pastelería").
 * @property {string} imagen - Ruta a la imagen del postre.
 */

/**
 * Lista que contiene todos los postres disponibles en la tienda.
 * Se utiliza como base de datos local en memoria.
 * 
 * @constant
 * @type {Postre[]}
 */
const postres = [
  // Pastelería
  { nombre: "Torta de Red Velvet", precio: 55000, categoria: "Pastelería", imagen: "img/redvelvet.png" },
  { nombre: "Tarta de Frutas Tropicales", precio: 48000, categoria: "Pastelería", imagen: "img/tartatropical.png" },
  { nombre: "Pie de Limón", precio: 50000, categoria: "Pastelería", imagen: "img/pielimon.png" },
  // Postres
  { nombre: "Flan de Vainilla", precio: 8000, categoria: "Postres", imagen: "img/flanvainilla.png" },
  { nombre: "Mousse de Chocolate", precio: 10000, categoria: "Postres", imagen: "img/moussechocolate.png" },
  { nombre: "Milhojas", precio: 12000, categoria: "Postres", imagen: "img/milhojas.png" },
  // Galletas
  { nombre: "Galletas de Avena y Miel", precio: 10000, categoria: "Galletas", imagen: "img/galletasavena.png" },
  { nombre: "Galletas de Chips", precio: 9000, categoria: "Galletas", imagen: "img/galletaschocolate.png" },
  { nombre: "Galletas de Red Velvet", precio: 10000, categoria: "Galletas", imagen: "img/galletasredvelvet.png" },
  // Repostería
  { nombre: "Brownie Clásico", precio: 6000, categoria: "Repostería", imagen: "img/brownie.png" },
  { nombre: "Strudel de Manzana", precio: 9000, categoria: "Repostería", imagen: "img/strudelmanzana.png" },
  { nombre: "Rollos de Canela", precio: 8000, categoria: "Repostería", imagen: "img/rollocanela.png" }
];

// ==========================================================================
// FUNCIONES DE LA TIENDA
// ==========================================================================

/**
 * Renderiza dinámicamente las tarjetas de postres en la interfaz.
 * Limpia el contenedor antes de agregar los elementos para evitar duplicados.
 *
 * @param {Postre[]} postresAMostrar - Lista de postres que serán renderizados.
 * @returns {void}
 */
function mostrarPostres(postresAMostrar) {
  const contenedorProductos = document.getElementById('productos-grid');
  contenedorProductos.innerHTML = '';

  postresAMostrar.forEach((postre, index) => {
    const precioFormateado = `$${postre.precio.toLocaleString('es-CO')}`;

    const divPostre = document.createElement('div');
    divPostre.classList.add('col');
    divPostre.setAttribute('data-aos', 'zoom-in');
    divPostre.setAttribute('data-aos-delay', (index % 4) * 50);

    divPostre.innerHTML = `
      <div class="card h-100 border-light shadow-sm hvr-grow">
        <a href="${postre.imagen}" data-lightbox="productos" data-title="${postre.nombre} - ${precioFormateado}">
          <img src="${postre.imagen}" class="card-img-top img-fluid border" alt="${postre.nombre}">
        </a>
        <div class="card-body text-center d-flex flex-column">
          <div>
            <h5 class="card-title">${postre.nombre}</h5>
            <p class="card-text fw-bold">${precioFormateado}</p>
          </div>
          <div class="mt-auto pt-3">
            <button class="btn btn-primary btn-sm">
              <i class="bi bi-cart-plus me-1"></i> Agregar
            </button>
          </div>
        </div>
      </div>
    `;
    contenedorProductos.appendChild(divPostre);
  });
}

/**
 * Inicializa la tienda configurando la visualización inicial de los postres
 * y estableciendo los eventos para el filtrado por categorías.
 *
 * @returns {void}
 */
function inicializarTienda() {
  mostrarPostres(postres);

  const filtros = document.querySelectorAll('#filtros-categoria a');

  filtros.forEach(filtro => {
    filtro.addEventListener('click', (event) => {
      event.preventDefault();

      filtros.forEach(f => f.classList.remove('active'));
      event.currentTarget.classList.add('active');

      const categoriaSeleccionada = event.currentTarget.dataset.category;
      const postresFiltrados = categoriaSeleccionada === 'Todas'
        ? postres
        : postres.filter(postre => postre.categoria === categoriaSeleccionada);

      mostrarPostres(postresFiltrados);
    });
  });
}

// ==========================================================================
// LÓGICA DEL FORMULARIO DE SUGERENCIAS
// ==========================================================================

/**
 * Referencia al formulario de sugerencias.
 * @type {HTMLFormElement}
 */
const form = document.getElementById('formularioSugerencias');

/**
 * Muestra un mensaje de error mediante SweetAlert2.
 *
 * @param {string} mensaje - Texto descriptivo del error.
 * @returns {void}
 */
function mostrarAlertaError(mensaje) {
  Swal.fire({
    icon: 'error',
    title: 'Campo Requerido',
    text: mensaje,
    confirmButtonColor: '#0d6efd'
  });
}

/**
 * Muestra un mensaje de éxito mediante SweetAlert2.
 * El mensaje se cierra automáticamente después de 2 segundos.
 *
 * @returns {void}
 */
function mostrarAlertaExito() {
  Swal.fire({
    icon: 'success',
    title: '¡Sugerencia Enviada!',
    text: 'Gracias por ayudarnos a mejorar.',
    showConfirmButton: false,
    timer: 2000
  });
}

/**
 * Evento que maneja la validación del formulario al intentar enviarlo.
 * Valida que el campo de texto y la categoría estén seleccionados antes de enviar.
 *
 * @event submit
 * @param {SubmitEvent} event - Evento de envío del formulario.
 */
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nombreProducto = document.getElementById('nombreProducto');
  const categoria = document.querySelector('input[name="categoria"]:checked');

  if (nombreProducto.value.trim() === '') {
    mostrarAlertaError('Por favor, ingresa el nombre del postre sugerido.');
    return;
  }

  if (!categoria) {
    mostrarAlertaError('Debes seleccionar una categoría para tu sugerencia.');
    return;
  }

  mostrarAlertaExito();
  form.reset();
  form.classList.remove('was-validated');
});

// ==========================================================================
// VALIDACIONES INTERACTIVAS DEL FORMULARIO
// ==========================================================================

/**
 * Referencia al campo de texto donde se ingresa el nombre del producto sugerido.
 * @type {HTMLInputElement}
 */
const nombreProductoInput = document.getElementById('nombreProducto');

/**
 * Referencia a los botones de selección (radio) para la categoría.
 * @type {NodeListOf<HTMLInputElement>}
 */
const categoriaRadios = document.querySelectorAll('input[name="categoria"]');

/**
 * Evento que valida el campo de texto al perder el foco (`blur`).
 * Aplica las clases de validación de Bootstrap en tiempo real.
 *
 * @event blur
 */
nombreProductoInput.addEventListener('blur', function () {
  if (this.value.trim() !== '') {
    this.classList.add('is-valid');
    this.classList.remove('is-invalid');
  } else {
    this.classList.add('is-invalid');
    this.classList.remove('is-valid');
  }
});


