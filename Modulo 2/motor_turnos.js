const escenarioPrueba = "A";

const nombreNegocio = "A Plomo";
const ivaPorcentaje = 0.21;
let nombreCliente = "Cliente de ejemplo";
let servicioSeleccionado = "Visita para tomar medidas";
let precioBaseServicio = 20000;
let duracionMinutos = 60;
let cuposDisponiblesDia = 2;
let esClienteVIP = false;
let codigoCuponIngresado = "";
let agendaAbierta = true;

if (escenarioPrueba === "B") {
  esClienteVIP = true;
  codigoCuponIngresado = "APicoYPala2026";
  cuposDisponiblesDia = 5;
} else if (escenarioPrueba === "C") {
  cuposDisponiblesDia = 0;
}

console.log(`${nombreNegocio.toUpperCase()} | Escenario ${escenarioPrueba}`);
console.log(`Cliente: ${nombreCliente}`);
console.log(`Servicio: ${servicioSeleccionado} (${duracionMinutos} minutos)`);
console.log(`Cupos antes de evaluar: ${cuposDisponiblesDia}`);

let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
  reservaAutorizada = true;
  cuposDisponiblesDia--;
  console.log(`[AUTORIZADA] Reserva aceptada.`);
} else {
  console.log(`[RECHAZADA] No hay cupos disponibles o la agenda está cerrada.`);
}

console.log(`Cupos restantes: ${cuposDisponiblesDia}`);

if (reservaAutorizada === true) {
  let porcentajeDescuento = 0;

  if (esClienteVIP === true || codigoCuponIngresado === "APicoYPala2026") {
    porcentajeDescuento = 0.20;
    console.log(`[DESCUENTO] Se aplica un 20% por cliente VIP o cupón APicoYPala2026.`);
  } else {
    console.log(`[TARIFA ESTÁNDAR] No se aplica descuento.`);
  }

  const montoDescuento = precioBaseServicio * porcentajeDescuento;
  const precioConDescuento = precioBaseServicio - montoDescuento;
  const montoIva = precioConDescuento * ivaPorcentaje;
  const precioFinalTotal = precioConDescuento + montoIva;

  console.log(`Resumen de facturación:`);
  console.log(`Precio base: $${precioBaseServicio.toFixed(2)}`);
  console.log(`Descuento: -$${montoDescuento.toFixed(2)}`);
  console.log(`Subtotal: $${precioConDescuento.toFixed(2)}`);
  console.log(`IVA (21%): $${montoIva.toFixed(2)}`);
  console.log(`Total a pagar: $${precioFinalTotal.toFixed(2)}`);
} else {
  console.log(`Proceso finalizado sin emisión de cobro.`);
}
