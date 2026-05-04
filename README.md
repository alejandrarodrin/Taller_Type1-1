# Taller TypeScript: Perfil académico interactivo

Este taller practica TypeScript aplicado al DOM usando una página web sencilla. La idea es cargar información desde `data.json`, renderizarla en HTML y permitir pequeñas interacciones desde JavaScript generado a partir de TypeScript.

## Estructura

```text
taller-typescript-perfil/
├── .vscode/
│   └── settings.json
├── data.json
├── estilos.css
├── foto.png
├── perfil.html
├── main.ts
├── main.js
└── README.md
```

## Cómo usarlo

1. Abre la carpeta en Visual Studio Code.
2. Instala TypeScript si no lo tienes:

```bash
npm install -g typescript
```

3. Compila el archivo TypeScript:

```bash
tsc main.ts --target ES2017 --module none
```

4. Abre `perfil.html` en el navegador.

## Actividades sugeridas

1. Cambia los datos del archivo `data.json` por tu propia información.
2. Agrega una nueva habilidad y verifica que aparezca en la página.
3. Modifica la función `calcularPromedio()` para mostrar un mensaje diferente si el promedio es menor a 3.5.
4. Agrega una nueva sección llamada `certificados` en el JSON y muéstrala desde TypeScript.
5. Cambia los estilos de las tarjetas en `estilos.css`.
