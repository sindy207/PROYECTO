function mostrarSeccion(id) {

    let secciones = document.querySelectorAll(".seccion");

    secciones.forEach(seccion => {
        seccion.classList.add("oculto");
    });

    document.getElementById(id).classList.remove("oculto");
}

function mostrarMensaje() {
    document.getElementById("mensaje").innerHTML =
        "Espero que pueda conocer mas al leer las siguientes definiciónes";
}

function saludar() {
    let nombre = document.getElementById("nombre").value;

    document.getElementById("saludo").innerHTML =
    "¡Gracias   " + nombre + " por visitar mi aplicación web.!";
}