import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const preguntar = (texto) => new Promise((resolve) => rl.question(texto, resolve));

function calcularInteres(montoPrestamo) {
  let tasa = 0.12;

  if (montoPrestamo <= 500) {
    tasa = 0.05;
  } else if (montoPrestamo <= 1500) {
    tasa = 0.08;
  }

  return montoPrestamo * tasa;
}

function gestionarPagos(deudaTotal, cuotaMensual) {
  let saldoPendiente = deudaTotal;
  let totalPagado = 0;
  let meses = 0;

  console.log("\n=== DETALLE DE PAGOS MENSUALES ===");

  while (saldoPendiente > 0) {
    meses++;
    let pagoMes = cuotaMensual;

    if (saldoPendiente < cuotaMensual) {
      pagoMes = saldoPendiente;
    }

    saldoPendiente = Number((saldoPendiente - pagoMes).toFixed(2));
    totalPagado = Number((totalPagado + pagoMes).toFixed(2));

    console.log(
      `Mes ${meses} | Pagado: $${pagoMes.toFixed(2)} | Saldo pendiente: $${saldoPendiente.toFixed(2)}`
    );
  }

  return {
    meses,
    totalPagado,
    saldoFinal: saldoPendiente
  };
}

async function iniciarPrograma() {
  const nombreCliente = (await preguntar("Nombre del cliente: ")).trim();
  const montoPrestamo = Number((await preguntar("Monto del préstamo ($): ")).trim());
  const cuotaMensual = Number((await preguntar("Cantidad a pagar mensualmente ($): ")).trim());

  if (!nombreCliente || Number.isNaN(montoPrestamo) || montoPrestamo <= 0 || Number.isNaN(cuotaMensual) || cuotaMensual <= 0) {
    console.log("\nError: Ingrese un nombre válido y valores numéricos mayores que cero.");
    rl.close();
    return;
  }

  const interesAplicado = Number(calcularInteres(montoPrestamo).toFixed(2));
  const deudaTotal = Number((montoPrestamo + interesAplicado).toFixed(2));
  const resultadoPagos = gestionarPagos(deudaTotal, cuotaMensual);

  console.log("\n=== REPORTE FINAL ===");
  console.log(`Cliente: ${nombreCliente}`);
  console.log(`Monto original del préstamo: $${montoPrestamo.toFixed(2)}`);
  console.log(`Interés aplicado: $${interesAplicado.toFixed(2)}`);
  console.log(`Monto total de la deuda: $${deudaTotal.toFixed(2)}`);
  console.log(`Total pagado en cuotas: $${resultadoPagos.totalPagado.toFixed(2)}`);
  console.log(`Meses necesarios para cancelar: ${resultadoPagos.meses}`);
  console.log(`Saldo pendiente final: $${resultadoPagos.saldoFinal.toFixed(2)}`);

  rl.close();
}

iniciarPrograma();