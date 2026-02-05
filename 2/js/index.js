import GestorTareas from "./GestorTareas.js";

const gestor = new GestorTareas();

const t1 = gestor.agregarTarea("Estudiar Promesas");
const t2 = gestor.agregarTarea("Hacer la UI en HTML");

gestor.toggleEstado(t1.id);
gestor.editarDescripcion(t2.id, "Hacer la UI con DOM");
gestor.eliminarTarea(t1.id);

const resumen = gestor
  .listarTareas()
  .map(({ id, descripcion, estado, fechaCreacion }) => {
    return `- [${estado}] ${descripcion} | id=${id} | creada=${new Date(fechaCreacion).toLocaleString()}`;
  });

console.log(`Tengo ${resumen.length} tareas:\n${resumen.join("\n")}`);
