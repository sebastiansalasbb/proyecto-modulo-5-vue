import Tarea from "./Tarea.js";

class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea = (descripcion, fechaLimite = null) => {
    const nueva = new Tarea({
      id: crypto.randomUUID(),
      descripcion,
      fechaLimite,
    });

    this.tareas = [...this.tareas, nueva];
    return nueva;
  };

  listarTareas = () => {
    return [...this.tareas];
  };

  buscarPorId = (id) => {
    return this.tareas.find((t) => t.id === id) ?? null;
  };

  editarDescripcion = (id, nuevaDescripcion) => {
    const tarea = this.buscarPorId(id);
    if (!tarea) return false;

    tarea.descripcion = nuevaDescripcion;
    return true;
  };

  toggleEstado = (id) => {
    const tarea = this.buscarPorId(id);
    if (!tarea) return false;

    tarea.toggleEstado();
    return true;
  };

  eliminarTarea = (id) => {
    const antes = this.tareas.length;
    this.tareas = this.tareas.filter((t) => t.id !== id);
    return this.tareas.length !== antes;
  };
}

export default GestorTareas;
