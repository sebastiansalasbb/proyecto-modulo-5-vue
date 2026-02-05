const API_URL = "https://jsonplaceholder.typicode.com/todos";

export const obtenerTareasAPI = async (limit = 5) => {
  try {
    const res = await fetch(`${API_URL}?_limit=${limit}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // Normalizamos
    return data.map((t) => ({
      id: String(t.id),
      descripcion: t.title,
      estado: t.completed ? "completada" : "pendiente",
      fechaCreacion: new Date(),
      fechaLimite: null,
    }));
  } catch (error) {
    console.error("Error al obtener tareas API:", error);
    return []; // fallback seguro
  }
};

export const guardarTareaAPI = async ({ descripcion, estado }) => {
  try {
    const body = {
      title: descripcion,
      completed: estado === "completada",
      userId: 1,
    };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Error al guardar tarea API:", error);
    return null;
  }
};
