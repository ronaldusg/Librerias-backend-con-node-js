import fs from "fs";
import { v4 as uuidv4 } from "uuid";

const DATA_FILE = "./data.json";

// Leer tareas desde el archivo
const leerTareas = () => {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

// Guardar tareas en el archivo
const guardarTareas = (tareas) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tareas, null, 2));
};

// GET todas
export const getTareas = (req, res) => {
  const tareas = leerTareas();
  res.json(tareas);
};

// GET por ID
export const getTareaById = (req, res) => {
  const tareas = leerTareas();
  const tarea = tareas.find((t) => t.id === req.params.id);
  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
};

// POST
export const createTarea = (req, res) => {
  const tareas = leerTareas();
  const nuevaTarea = {
    id: uuidv4(),
    titulo: req.body.titulo,
    descripcion: req.body.descripcion || "",
    fecha: req.body.fecha,
  };
  tareas.push(nuevaTarea);
  guardarTareas(tareas);
  res.status(201).json(nuevaTarea);
};

// PUT
export const updateTarea = (req, res) => {
  const tareas = leerTareas();
  const index = tareas.findIndex((t) => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Tarea no encontrada" });

  tareas[index] = { ...tareas[index], ...req.body };
  guardarTareas(tareas);
  res.json(tareas[index]);
};

// DELETE
export const deleteTarea = (req, res) => {
  const tareas = leerTareas();
  const nuevasTareas = tareas.filter((t) => t.id !== req.params.id);
  if (tareas.length === nuevasTareas.length) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }
  guardarTareas(nuevasTareas);
  res.json({ mensaje: "Tarea eliminada" });
};