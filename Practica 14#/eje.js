import readline from 'node:readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const preguntar = (texto) => new Promise((resolve) => rl.question(texto, resolve));

const ocupacionSalas = [
  [1, 0, 1, 0],
  [0, 1, 1, 0],
  [1, 1, 0, 0]
];

function mostrarResumen() {
  let totalGeneral = 0;

  console.log("\n=== RESUMEN DE OCUPACIÓN DE SALAS ===");

  for (let sala = 0; sala < ocupacionSalas.length; sala++) {
    let subtotalSala = 0;
    console.log(`\nSala ${sala + 1}:`);

    for (let franja = 0; franja < ocupacionSalas[sala].length; franja++) {
      const estadoValor = ocupacionSalas[sala][franja];
      const estadoTexto = estadoValor === 1 ? "Ocupada" : "Disponible";

      if (estadoValor === 1) {
        subtotalSala++;
      }

      console.log(`  Franja ${franja + 1}: ${estadoTexto} (${estadoValor})`);
    }

    totalGeneral += subtotalSala;
    console.log(`  Total ocupadas en Sala ${sala + 1}: ${subtotalSala}`);
  }

  console.log(`\nTotal general de franjas ocupadas: ${totalGeneral}`);
}

async function actualizarOcupacion() {
  const numSala = Number((await preguntar("\nIngresa el número de sala (1 a 3): ")).trim());
  const numFranja = Number((await preguntar("Ingresa el número de franja horaria (1 a 4): ")).trim());
  const nuevoEstado = Number((await preguntar("Ingresa el nuevo estado (1 = Ocupada, 0 = Disponible): ")).trim());

  const salaValida = Number.isInteger(numSala) && numSala >= 1 && numSala <= ocupacionSalas.length;
  const franjaValida = salaValida && Number.isInteger(numFranja) && numFranja >= 1 && numFranja <= ocupacionSalas[numSala - 1].length;
  const estadoValido = Number.isInteger(nuevoEstado) && (nuevoEstado === 1 || nuevoEstado === 0);

  if (!salaValida) {
    console.log("Error: El número de sala debe estar entre 1 y 3. Regresando al menú...");
    return;
  }

  if (!franjaValida) {
    console.log("Error: El número de franja horaria debe estar entre 1 y 4. Regresando al menú...");
    return;
  }

  if (!estadoValido) {
    console.log("Error: El estado debe ser estrictamente 1 o 0. Regresando al menú...");
    return;
  }

  ocupacionSalas[numSala - 1][numFranja - 1] = nuevoEstado;
  const textoEstado = nuevoEstado === 1 ? "Ocupada" : "Disponible";
  console.log(`Actualizado: Sala ${numSala}, Franja ${numFranja} ahora está ${textoEstado} (${nuevoEstado}).`);
}

async function menu() {
  let salir = false;

  while (!salir) {
    console.log("\n=== CONTROL DE SALAS DE CÓMPUTO ===");
    console.log("1. Mostrar la matriz y el resumen de ocupación");
    console.log("2. Actualizar la ocupación de una sala en una franja");
    console.log("3. Salir del programa");

    const opcion = (await preguntar("\nElige una opción: ")).trim();

    switch (opcion) {
      case "1":
        mostrarResumen();
        break;
      case "2":
        await actualizarOcupacion();
        break;
      case "3":
        salir = true;
        console.log("Cerrando el programa...");
        break;
      default:
        console.log("Error: Opción inválida. Por favor elige 1, 2 o 3.");
    }
  }

  rl.close();
}

menu();