import readline from 'node:readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const preguntar = (texto) => new Promise((resolve) => rl.question(texto, resolve));

const inventario = [];
let siguienteId = 1;

async function registrarProducto() {
  const nombre = (await preguntar("\nNombre del producto: ")).trim();
  const precio = Number(await preguntar("Precio del producto: "));
  const stock = Number(await preguntar("Cantidad en stock: "));

  if (!nombre || Number.isNaN(precio) || precio < 0 || Number.isNaN(stock) || stock < 0) {
    console.log("Datos inválidos. Revisa el nombre, precio y stock.");
    return;
  }

  const id = siguienteId++;
  const producto = { id, nombre, precio, stock };
  inventario.push(producto);

  console.log(`Producto registrado con ID ${id}: ${nombre}`);
}

function mostrarProductos() {
  if (inventario.length === 0) {
    console.log("\nEl inventario está vacío. No hay productos registrados.");
    return;
  }

  console.log("\n--- INVENTARIO DE PRODUCTOS ---");
  for (const producto of inventario) {
    const { id, nombre, precio, stock } = producto;
    console.log(`ID: ${id} | Nombre: ${nombre} | Precio: $${precio.toFixed(2)} | Stock: ${stock}`);
  }
}

async function buscarProductoPorId() {
  if (inventario.length === 0) {
    console.log("\nEl inventario está vacío. No hay productos para buscar.");
    return;
  }

  const idBuscado = Number(await preguntar("\nIngresa el ID del producto: "));
  const encontrado = inventario.find((producto) => producto.id === idBuscado);

  if (!encontrado) {
    console.log(`No se encontró ningún producto con el ID ${idBuscado}.`);
    return;
  }

  const { id, nombre, precio, stock } = encontrado;
  console.log("\n--- PRODUCTO ENCONTRADO ---");
  console.log(`ID: ${id}`);
  console.log(`Nombre: ${nombre}`);
  console.log(`Precio: $${precio.toFixed(2)}`);
  console.log(`Stock: ${stock}`);
}

async function menu() {
  let salir = false;

  while (!salir) {
    console.log("\n=== SISTEMA DE INVENTARIO ===");
    console.log("1. Registrar un producto");
    console.log("2. Mostrar todos los productos");
    console.log("3. Buscar un producto por su ID");
    console.log("4. Salir del programa");

    const opcion = (await preguntar("\nElige una opción: ")).trim();

    switch (opcion) {
      case "1":
        await registrarProducto();
        break;
      case "2":
        mostrarProductos();
        break;
      case "3":
        await buscarProductoPorId();
        break;
      case "4":
        salir = true;
        console.log("Saliendo del programa...");
        break;
      default:
        console.log("Opción no válida, intenta de nuevo.");
    }
  }

  rl.close();
}

menu();