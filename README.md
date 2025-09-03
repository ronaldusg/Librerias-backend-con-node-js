API de Gestión de Tareas
------------------------

## Table of Contents
1. General Info
2. Technologies
3. Installation
4. Configuration & Usage

### General Info
API REST de gestión de tareas creada con Node.js y Express.
Permite crear, leer, actualizar y eliminar (CRUD) tareas que se almacenan en un archivo data.json.
El proyecto es usado como práctica inicial de APIs y manejo de middlewares.

### Technologies
La lista de tecnologías utilizadas en el proyecto:
* Node.js: v18+
* Express: ^4.18
* dotenv: ^16
* uuid: ^9

### Installation
Clona el repositorio e instala las dependencias.

* $ git clone https://github.com/ronaldusg/Librerias-backend-con-node-js.git
* $ cd api-tareas
* $ npm install

### Configuration & Usage
En el archivo .env se agrega:

* PORT=3000

Luego, levanta el servidor en modo desarrollo:

* $ npm run watch

Si todo funciona bien se debería ver:

* Servidor corriendo en http://localhost:3000

### Usage
Todos los endpoints requieren un header de autorización:

* Authorization: 1234

Ejemplos de uso:

* GET /api/tareas → Lista todas las tareas.

* GET /api/tareas/:id → Obtiene una tarea por ID.

* POST /api/tareas → Crea una nueva tarea.

* PUT /api/tareas/:id → Actualiza una tarea existente.

* DELETE /api/tareas/:id → Elimina una tarea.