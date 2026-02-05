import GestorTareas from "./GestorTareas.js";

const gestor = new GestorTareas();

// DOM refs
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-descripcion");
const btnAgregar = document.querySelector("#btn-agregar");
const lista = document.querySelector("#lista-tareas");
const contador = document.querySelector("#contador");

const MAX = 60;

// Render: reconstruye la lista según el estado actual
const renderTareas = () => {
  const tareas = gestor.listarTareas();

  lista.innerHTML = tareas
    .map(({ id, descripcion, estado }) => {
      const checked = estado === "completada" ? "checked" : "";
      const clase =
        estado === "completada" ? "text-decoration-line-through" : "";

      return `
        <li class="list-group-item d-flex justify-content-between align-items-center"
            data-id="${id}">
          <div class="d-flex align-items-center gap-2">
            <input class="form-check-input" type="checkbox" data-action="toggle" ${checked}/>
            <span class="${clase}">${descripcion}</span>
          </div>

          <button class="btn btn-sm btn-outline-danger" data-action="delete">
            <i class="bi bi-trash"></i>
          </button>
        </li>
      `;
    })
    .join("");
};

// Evento submit: agregar tarea
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const descripcion = input.value.trim();
  if (!descripcion) return;

  gestor.agregarTarea(descripcion);
  input.value = "";
  contador.textContent = "0";
  btnAgregar.disabled = true;

  renderTareas();
});

// Evento keyup: interactividad mientras escribe
input.addEventListener("keyup", () => {
  const texto = input.value;
  contador.textContent = String(texto.length);

  // habilitar/deshabilitar botón
  btnAgregar.disabled = texto.trim().length === 0;

  // límite simple
  if (texto.length > MAX) {
    input.value = texto.slice(0, MAX);
    contador.textContent = String(MAX);
  }
});

// Evento click (delegación): toggle y delete desde la lista
lista.addEventListener("click", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;

  const id = li.dataset.id;
  const action = e.target.closest("[data-action]")?.dataset.action;

  if (action === "delete") {
    gestor.eliminarTarea(id);
    renderTareas();
  }

  if (action === "toggle") {
    gestor.toggleEstado(id);
    renderTareas();
  }
});

// Evento mouseover: resaltar item al pasar el mouse
lista.addEventListener("mouseover", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  li.classList.add("shadow-sm");
});

lista.addEventListener("mouseout", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  li.classList.remove("shadow-sm");
});

// primer pintado
renderTareas();
