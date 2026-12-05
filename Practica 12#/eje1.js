import readline from 'node:readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const preguntar = (texto) => new Promise((resolve) => rl.question(texto, resolve));

let disponibles = [
  "Cien años de soledad",
  "Don Quijote de la Mancha",
  "El principito",
  "1984",
  "Clean Code"
];

let prestados = [];

function mostrarCatalogo() {
  console.log("\n--- ESTADO ACTUAL DEL CATÁLOGO ---");

  const listaDisponibles = disponibles.map((libro, i) => `${i + 1}. ${libro} [Disponible]`);
  const listaPrestados = prestados.map((libro, i) => `${i + 1}. ${libro} [Prestado]`);

  if (listaDisponibles.length > 0) {
    console.log("\nDisponibles:");
    console.log(listaDisponibles.join("\n"));
  } else {
    console.log("\nDisponibles: No hay libros disponibles.");
  }

  if (listaPrestados.length > 0) {
    console.log("\nPrestados:");
    console.log(listaPrestados.join("\n"));
  } else {
    console.log("\nPrestados: No hay libros prestados.");
  }
}

async function agregarLibro() {
  const titulo = (await preguntar("\nNombre del nuevo libro: ")).trim();
  if (!titulo) {
    console.log("El título no puede estar vacío.");
    return;
  }

  const posicion = (await preguntar("¿Agregar al (1) inicio o al (2) final? ")).trim();

  if (posicion === "1") {
    disponibles = [titulo, ...disponibles];
    console.log(`"${titulo}" agregado al inicio de disponibles.`);
  } else if (posicion === "2") {
    disponibles = [...disponibles, titulo];
    console.log(`"${titulo}" agregado al final de disponibles.`);
  } else {
    console.log("Opción no válida.");
  }
}

async function prestarLibro() {
  const buscar = (await preguntar("\nNombre del libro a prestar: ")).trim().toLowerCase();
  const indice = disponibles.findIndex((libro) => libro.toLowerCase() === buscar);

  if (indice === -1) {
    const estaPrestado = prestados.some((libro) => libro.toLowerCase() === buscar);
    if (estaPrestado) {
      console.log("Ese libro ya está prestado.");
    } else {
      console.log("Ese libro no se encuentra en disponibles.");
    }
    return;
  }

  const [libroPrestado] = disponibles.splice(indice, 1);
  prestados = [...prestados, libroPrestado];
  console.log(`Préstamo registrado: "${libroPrestado}".`);
}

async function devolverLibro() {
  if (prestados.length === 0) {
    console.log("\nNo hay libros prestados para devolver.");
    return;
  }

  const buscar = (await preguntar("\nNombre del libro a devolver: ")).trim().toLowerCase();
  const indice = prestados.findIndex((libro) => libro.toLowerCase() === buscar);

  if (indice === -1) {
    console.log("Ese libro no figura en la lista de prestados.");
    return;
  }

  const [libroDevuelto] = prestados.splice(indice, 1);
  disponibles = [...disponibles, libroDevuelto];
  console.log(`Devolución completada: "${libroDevuelto}" vuelve a estar disponible.`);
}

async function buscarLibro() {
  const clave = (await preguntar("\nIngresa el nombre o palabra clave: ")).trim().toLowerCase();
  if (!clave) {
    console.log("Escribe una palabra clave para buscar.");
    return;
  }

  const encontradosDisp = disponibles.filter((libro) => libro.toLowerCase().includes(clave));
  const encontradosPrest = prestados.filter((libro) => libro.toLowerCase().includes(clave));

  if (encontradosDisp.length === 0 && encontradosPrest.length === 0) {
    console.log("No se encontraron libros con esa búsqueda.");
    return;
  }

  console.log("\n--- RESULTADOS DE BÚSQUEDA ---");
  encontradosDisp.forEach((libro) => console.log(`- ${libro} -> Disponible`));
  encontradosPrest.forEach((libro) => console.log(`- ${libro} -> Prestado`));
}

async function menu() {
  let salir = false;

  while (!salir) {
    console.log("\n=== BIBLIOTECA CENTRAL ===");
    console.log("1. Ver catálogo completo");
    console.log("2. Agregar nuevo libro");
    console.log("3. Prestar libro");
    console.log("4. Devolver libro");
    console.log("5. Buscar libro o verificar estado");
    console.log("6. Salir");

    const opcion = (await preguntar("\nElige una opción: ")).trim();

    switch (opcion) {
      case "1":
        mostrarCatalogo();
        break;
      case "2":
        await agregarLibro();
        break;
      case "3":
        await prestarLibro();
        break;
      case "4":
        await devolverLibro();
        break;
      case "5":
        await buscarLibro();
        break;
      case "6":
        salir = true;
        console.log("Saliendo del sistema...");
        break;
      default:
        console.log("Opción no válida, intenta de nuevo.");
    }
  }

  rl.close();
}

menu();