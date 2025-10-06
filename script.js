class Tarea {
    constructor(titulo, caracteristica) {
    this.titulo = titulo;
    this.caracteristica = caracteristica;
    this.completada = false;
    }
    getTitulo() {
    return this.titulo;
    }

    getCaracteristica() {
    return this.caracteristica;
    }
    getEstado() {
    return this.completada ? "Completada" : "Pendiente";
    }
    cambiarEstado() {
    this.completada = !this.completada;
    }
}

var listaTareas = [];
var form = document.getElementById("formTarea");
form.addEventListener("submit", function(e) {
    e.preventDefault();

    var titulo = document.getElementById("titulo").value;
    var caracteristica = document.getElementById("caracteristica").value;
    var nuevaTarea = new Tarea(titulo, caracteristica);
    listaTareas.push(nuevaTarea);
    listarTareas();
    form.reset();
});
function listarTareas() {
    var contenedor = document.getElementById("lista");
    contenedor.innerHTML = "";

    for (var i = 0; i < listaTareas.length; i++) {
        var tarea = listaTareas[i];
    contenedor.innerHTML += 
        tarea.getTitulo() + " - " + tarea.getCaracteristica() + 
        " | Estado: " + tarea.getEstado() +
        " <button onclick='cambiarEstado(" + i + ")'>Cambiar Estado</button><br><br>";
    }
}
function cambiarEstado(indice) {
    listaTareas[indice].cambiarEstado();
    listarTareas();
}