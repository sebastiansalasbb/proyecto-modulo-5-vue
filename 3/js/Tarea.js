class Tarea {
  constructor({
    id,
    descripcion,
    estado = "pendiente",
    fechaCreacion = new Date(),
  }) {
    this.id = id;
    this.descripcion = descripcion;
    this.estado = estado;
    this.fechaCreacion = fechaCreacion;
  }

  completar = () => {
    this.estado = "completada";
  };

  marcarPendiente = () => {
    this.estado = "pendiente";
  };

  toggleEstado = () => {
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
  };
}

export default Tarea;
