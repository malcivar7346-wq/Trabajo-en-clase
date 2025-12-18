// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", () => {

    // Activar clic en tareas existentes
    document.querySelectorAll("li").forEach(tarea => {
        tarea.addEventListener("click", () => {
            tarea.classList.toggle("completada");
        });
    });

});

// Función global (botones)
function accion(opcion) {
    if (opcion === 1) agregarTarea();
    if (opcion === 2) eliminarCompletadas();
    if (opcion === 3) cambiarTema();
}

// Agregar tarea
function agregarTarea() {
    const texto = prompt("Escribe una nueva tarea:");
    if (!texto) return;

    const ul = document.getElementById("lista");
    const li = document.createElement("li");
    li.textContent = "🆕 " + texto;

    li.addEventListener("click", () => {
        li.classList.toggle("completada");
    });

    ul.appendChild(li);
}

// Eliminar tareas completadas
function eliminarCompletadas() {
    document.querySelectorAll(".completada").forEach(tarea => tarea.remove());
}

// Cambiar tema claro / oscuro
function cambiarTema() {
    document.body.classList.toggle("tema-claro");
}
