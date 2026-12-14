const nombreNegocio = "A Plomo";
const precioBase = 20000;
const duracionMinutos = 60;
const cuponValido = "APicoYPala2026";
const porcentajeDescuento = 0.20;

let nombreCliente = "Jorge Martinez";
let telefonoCliente = "+54 9 11 3544-9212";
let servicioSeleccionado = "Visita para tomar medidas";
let fechaTurno = "15-12-2026";
let horaTurno = "15:30";
let codigoCupon = "APicoYPala2026";

let cupoDisponible = 3;
let esClienteVIP = true;

let descuento = 0;
let precioFinal = 0;
let turnoConfirmado = false;

console.log(`=== ${nombreNegocio} - Gestión de Reserva ===`);
console.log(`Cliente: ${nombreCliente} (Tel: ${telefonoCliente})`);
console.log(`Servicio elegido: ${servicioSeleccionado} (${duracionMinutos} minutos)`);
console.log(`Fecha y hora solicitadas: ${fechaTurno} a las ${horaTurno}`);
console.log(`Cupón ingresado: ${codigoCupon}`);
console.log(`Cupos disponibles en agenda: ${cupoDisponible}`);
console.log("--------------------------------------------");

if (cupoDisponible > 0) {
  if (codigoCupon === cuponValido || esClienteVIP === true) {
    descuento = Number(precioBase) * porcentajeDescuento;
  } else {
    descuento = 0;
  }

  precioFinal = Number(precioBase) - descuento;
  turnoConfirmado = true;

  console.log(`Reserva confirmada para ${nombreCliente}`);
  console.log(`Detalle del turno: ${servicioSeleccionado} | ${fechaTurno} ${horaTurno} (${duracionMinutos} min)`);
  console.log(`Contacto registrado: ${telefonoCliente}`);
  console.log(`Precio base: $${precioBase}`);
  console.log(`Descuento aplicado: -$${descuento}`);
  console.log(`Total a pagar: $${precioFinal}`);
  console.log(`Estado (turnoConfirmado): ${turnoConfirmado}`);
} else {
  console.log(`Horario no disponible. Seleccioná otra fecha.`);
  console.log(`Estado (turnoConfirmado): ${turnoConfirmado}`);
}
