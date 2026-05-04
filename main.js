const obtenerElemento = (id) => {
    const elemento = document.getElementById(id);
    if (!elemento) {
        throw new Error(`No se encontró el elemento con id: ${id}`);
    }
    return elemento;
};
const renderizarHabilidades = (habilidades) => {
    const lista = obtenerElemento("habilidades");
    lista.innerHTML = habilidades
        .map((habilidad) => `<li>${habilidad}</li>`)
        .join("");
};
const renderizarProyectos = (proyectos) => {
    const contenedor = obtenerElemento("proyectos");
    contenedor.innerHTML = proyectos
        .map((proyecto) => `
        <div class="proyecto">
          <h3>${proyecto.titulo}</h3>
          <p>${proyecto.descripcion}</p>
          <small><strong>Tecnologías:</strong> ${proyecto.tecnologias.join(", ")}</small>
        </div>
      `)
        .join("");
};
const renderizarMaterias = (materias) => {
    const contenedor = obtenerElemento("materias");
    contenedor.innerHTML = materias
        .map((materia) => `
        <div class="materia">
          <span>${materia.nombre}</span>
          <strong>${materia.nota.toFixed(1)}</strong>
        </div>
      `)
        .join("");
};
const calcularPromedio = (materias) => {
    const suma = materias.reduce((total, materia) => total + materia.nota, 0);
    return suma / materias.length;
};
const mostrarPromedio = (materias) => {
    const promedio = calcularPromedio(materias);
    const resultado = obtenerElemento("resultadoPromedio");
    const estado = promedio >= 3.5 ? "Aprobado" : "Debe reforzar";
    resultado.textContent = `Promedio: ${promedio.toFixed(2)} - Estado: ${estado}`;
};
const cargarPerfil = async () => {
    const respuesta = await fetch("data.json");
    const perfil = await respuesta.json();
    obtenerElemento("nombre").textContent = perfil.nombre;
    obtenerElemento("rol").textContent = perfil.rol;
    obtenerElemento("ubicacion").textContent = perfil.ciudad;
    obtenerElemento("contacto").textContent = `${perfil.correo} | ${perfil.telefono}`;
    obtenerElemento("resumen").textContent = perfil.resumen;
    renderizarHabilidades(perfil.habilidades);
    renderizarProyectos(perfil.proyectos);
    renderizarMaterias(perfil.materias);
    obtenerElemento("btnPromedio").addEventListener("click", () => {
        mostrarPromedio(perfil.materias);
    });
};
cargarPerfil().catch((error) => {
    console.error("Error al cargar el perfil:", error);
});
