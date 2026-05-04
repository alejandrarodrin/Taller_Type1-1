interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
}

interface Materia {
  nombre: string;
  nota: number;
}

interface PerfilAcademico {
  nombre: string;
  rol: string;
  ciudad: string;
  correo: string;
  telefono: string;
  resumen: string;
  habilidades: string[];
  proyectos: Proyecto[];
  materias: Materia[];
}

const obtenerElemento = <T extends HTMLElement>(id: string): T => {
  const elemento = document.getElementById(id);

  if (!elemento) {
    throw new Error(`No se encontró el elemento con id: ${id}`);
  }

  return elemento as T;
};

const renderizarHabilidades = (habilidades: string[]): void => {
  const lista = obtenerElemento<HTMLUListElement>("habilidades");
  lista.innerHTML = habilidades
    .map((habilidad) => `<li>${habilidad}</li>`)
    .join("");
};

const renderizarProyectos = (proyectos: Proyecto[]): void => {
  const contenedor = obtenerElemento<HTMLDivElement>("proyectos");

  contenedor.innerHTML = proyectos
    .map(
      (proyecto) => `
        <div class="proyecto">
          <h3>${proyecto.titulo}</h3>
          <p>${proyecto.descripcion}</p>
          <small><strong>Tecnologías:</strong> ${proyecto.tecnologias.join(", ")}</small>
        </div>
      `
    )
    .join("");
};

const renderizarMaterias = (materias: Materia[]): void => {
  const contenedor = obtenerElemento<HTMLDivElement>("materias");

  contenedor.innerHTML = materias
    .map(
      (materia) => `
        <div class="materia">
          <span>${materia.nombre}</span>
          <strong>${materia.nota.toFixed(1)}</strong>
        </div>
      `
    )
    .join("");
};

const calcularPromedio = (materias: Materia[]): number => {
  const suma = materias.reduce((total, materia) => total + materia.nota, 0);
  return suma / materias.length;
};

const mostrarPromedio = (materias: Materia[]): void => {
  const promedio = calcularPromedio(materias);
  const resultado = obtenerElemento<HTMLDivElement>("resultadoPromedio");
  const estado = promedio >= 3.5 ? "Aprobado" : "Debe reforzar";

  resultado.textContent = `Promedio: ${promedio.toFixed(2)} - Estado: ${estado}`;
};

const cargarPerfil = async (): Promise<void> => {
  const respuesta = await fetch("data.json");
  const perfil: PerfilAcademico = await respuesta.json();

  obtenerElemento<HTMLHeadingElement>("nombre").textContent = perfil.nombre;
  obtenerElemento<HTMLParagraphElement>("rol").textContent = perfil.rol;
  obtenerElemento<HTMLParagraphElement>("ubicacion").textContent = perfil.ciudad;
  obtenerElemento<HTMLParagraphElement>("contacto").textContent = `${perfil.correo} | ${perfil.telefono}`;
  obtenerElemento<HTMLParagraphElement>("resumen").textContent = perfil.resumen;

  renderizarHabilidades(perfil.habilidades);
  renderizarProyectos(perfil.proyectos);
  renderizarMaterias(perfil.materias);

  obtenerElemento<HTMLButtonElement>("btnPromedio").addEventListener("click", () => {
    mostrarPromedio(perfil.materias);
  });
};

cargarPerfil().catch((error) => {
  console.error("Error al cargar el perfil:", error);
});
