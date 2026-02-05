import GestorTareas from "./GestorTareas.js";

const gestor = new GestorTareas();

// DOM
const form = document.querySelector("#form-tarea");
const inputDesc = document.querySelector("#input-descripcion");
const inputDeadline = document.querySelector("#input-deadline");
const btnAgregar = document.querySelector("#btn-agregar");
const lista = document.querySelector("#lista-tareas");
const contador = document.querySelector("#contador");

// Toast (arriba a la derecha)
const toastEl = document.querySelector("#notificacion");
const toastTexto = document.querySelector("#notificacion-texto");
const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2000 });

const MAX = 60;

// Helpers
const mostrarNotificacion = (mensaje) => {
  toastTexto.textContent = mensaje;
  toast.show();
};

const formatearRestante = (ms) => {
  if (ms <= 0) return "⏰ Vencida";

  const totalSeg = Math.floor(ms / 1000);
  const seg = totalSeg % 60;
  const totalMin = Math.floor(totalSeg / 60);
  const min = totalMin % 60;
  const totalHoras = Math.floor(totalMin / 60);
  const horas = totalHoras % 24;
  const dias = Math.floor(totalHoras / 24);

  const pad = (n) => String(n).padStart(2, "0");
  return dias > 0
    ? `${dias}d ${pad(horas)}:${pad(min)}:${pad(seg)}`
    : `${pad(horas)}:${pad(min)}:${pad(seg)}`;
};

// Render
const renderTareas = () => {
  const tareas = gestor.listarTareas();

  lista.innerHTML = tareas
    .map(({ id, descripcion, estado, fechaLimite }) => {
      const checked = estado === "completada" ? "checked" : "";
      const clase =
        estado === "completada" ? "text-decoration-line-through" : "";

      const deadlineHTML = fechaLimite
        ? `<span class="badge text-bg-warning ms-2" data-deadline="${fechaLimite}">...</span>`
        : "";

      return `
        <li class="list-group-item d-flex justify-content-between align-items-center"
            data-id="${id}">
          <div class="d-flex align-items-center gap-2">
            <input class="form-check-input" type="checkbox" data-action="toggle" ${checked}/>
            <span class="${clase}">${descripcion}</span>
            ${deadlineHTML}
          </div>

          <button class="btn btn-sm btn-outline-danger" data-action="delete">
            <i class="bi bi-trash"></i>
          </button>
        </li>
      `;
    })
    .join("");
};

// Eventos
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const descripcion = inputDesc.value.trim();
  if (!descripcion) return;

  const deadlineValue = inputDeadline.value;
  const fechaLimite = deadlineValue
    ? new Date(deadlineValue).toISOString()
    : null;

  btnAgregar.disabled = true;
  btnAgregar.textContent = "Agregando...";

  setTimeout(() => {
    gestor.agregarTarea(descripcion, fechaLimite);

    inputDesc.value = "";
    inputDeadline.value = "";
    contador.textContent = "0";

    btnAgregar.textContent = "Agregar";
    btnAgregar.disabled = true;

    renderTareas();
    mostrarNotificacion("✅ Tarea agregada");
  }, 800);
});

inputDesc.addEventListener("keyup", () => {
  const texto = inputDesc.value;
  contador.textContent = String(texto.length);

  btnAgregar.disabled = texto.trim().length === 0;

  if (texto.length > MAX) {
    inputDesc.value = texto.slice(0, MAX);
    contador.textContent = String(MAX);
  }
});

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

// Contador regresivo
setInterval(() => {
  document.querySelectorAll("[data-deadline]").forEach((badge) => {
    const iso = badge.dataset.deadline;
    const ms = new Date(iso).getTime() - Date.now();
    badge.textContent = `⏳ ${formatearRestante(ms)}`;

    if (ms <= 0) {
      badge.classList.remove("text-bg-warning");
      badge.classList.add("text-bg-danger");
    }
  });
}, 1000);

renderTareas();
