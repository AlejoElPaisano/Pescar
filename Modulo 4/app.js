// Datos del negocio: precios base antes de descuento e IVA.
const nombreNegocio = "A Plomo";
const precioVisitaMedidas = 20000;
const precioVisitaReparacion = 20000;
const ivaPorcentaje = 0.21;
const descuentoPorcentaje = 0.20;
const codigoCuponValido = "APicoYPala2026";

// Datos simulados: cambiá estos valores para probar otras reservas.
let nombreCliente = "Cliente de ejemplo";
let servicioSeleccionado = "Visita para tomar medidas";
let dineroIngresado = 30000;
let cuposDisponiblesDia = 2;
let agendaAbierta = true;
let esClienteVIP = false;
let codigoCuponIngresado = "";

let precioBaseServicio = 0;
let duracionMinutos = 60;
let servicioValido = false;
let reservaAutorizada = false;

console.log(`${nombreNegocio} | Reserva de visita`);
console.log(`Cliente: ${nombreCliente}`);
console.log(`Servicio: ${servicioSeleccionado}`);
console.log(`Cupos antes de evaluar: ${cuposDisponiblesDia}`);

// El else final rechaza servicios que no pertenecen al catálogo.
if (servicioSeleccionado === "Visita para tomar medidas") {
  precioBaseServicio = precioVisitaMedidas;
  servicioValido = true;
} else if (servicioSeleccionado === "Visita para revisar una reparación") {
  precioBaseServicio = precioVisitaReparacion;
  servicioValido = true;
} else {
  console.log(`[ERROR] El servicio seleccionado no existe.`);
}

if (servicioValido === true) {
  if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
    let porcentajeDescuento = 0;

    // VIP o cupón habilitan un solo descuento, no dos acumulados.
    if (esClienteVIP === true || codigoCuponIngresado === codigoCuponValido) {
      porcentajeDescuento = descuentoPorcentaje;
    }

    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIva = precioConDescuento * ivaPorcentaje;
    const precioFinalTotal = precioConDescuento + montoIva;

    console.log(`Duración: ${duracionMinutos} minutos`);
    console.log(`Precio base: $${precioBaseServicio.toFixed(2)}`);
    console.log(`Descuento: -$${montoDescuento.toFixed(2)}`);
    console.log(`Subtotal: $${precioConDescuento.toFixed(2)}`);
    console.log(`IVA (21%): $${montoIva.toFixed(2)}`);
    console.log(`Total a pagar: $${precioFinalTotal.toFixed(2)}`);

    // El cupo se consume únicamente si el dinero cubre el total.
    if (dineroIngresado >= precioFinalTotal) {
      const vuelto = dineroIngresado - precioFinalTotal;
      reservaAutorizada = true;
      cuposDisponiblesDia--;
      console.log(`[CONFIRMADA] Reserva para ${nombreCliente}.`);
      console.log(`Vuelto: $${vuelto.toFixed(2)}`);
    } else {
      const dineroFaltante = precioFinalTotal - dineroIngresado;
      console.log(`[PAGO INSUFICIENTE] Faltan $${dineroFaltante.toFixed(2)}.`);
    }
  } else {
    console.log(`[RECHAZADA] No hay cupos disponibles o la agenda está cerrada.`);
  }
}

if (reservaAutorizada === false) {
  console.log(`Proceso finalizado sin emisión de cobro.`);
}
console.log(`Cupos restantes: ${cuposDisponiblesDia}`);


/*
- La estructura if / else if / else identifica el servicio elegido y rechaza los que NO ofrece APlomo.
- Después, el código verifica que haya cupos, que la agenda esté abierta y que el dinero alcance para cubrir el total.
- Protejo la caja y la agenda: solo confirmamos y descontamos un cupo cuando el pago alcanza, informando el vuelto o el faltante.
*/
