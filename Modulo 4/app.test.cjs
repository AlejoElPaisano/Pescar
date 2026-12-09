// Estas pruebas son herramientas de revisión, no forman parte del motor básico.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function ejecutar(cambios = {}) {
  let codigo = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  for (const [nombre, valor] of Object.entries(cambios)) {
    const declaracion = new RegExp(`let ${nombre} = [^;]+;`);
    assert.match(codigo, declaracion);
    codigo = codigo.replace(declaracion, () => `let ${nombre} = ${JSON.stringify(valor)};`);
  }
  const resultado = spawnSync(process.execPath, ['-e', codigo], { encoding: 'utf8' });
  assert.ifError(resultado.error);
  assert.equal(resultado.status, 0);
  assert.equal(resultado.stderr, '');
  return resultado.stdout.replace(/\r\n/g, '\n');
}

const cabecera = (servicio = 'Visita para tomar medidas', cupos = 2) =>
  `A Plomo | Reserva de visita\nCliente: Cliente de ejemplo\nServicio: ${servicio}\nCupos antes de evaluar: ${cupos}\n`;
const factura = (descuento = false) =>
  `Duración: 60 minutos\nPrecio base: $20000.00\nDescuento: -$${descuento ? '4000.00' : '0.00'}\nSubtotal: $${descuento ? '16000.00' : '20000.00'}\nIVA (21%): $${descuento ? '3360.00' : '4200.00'}\nTotal a pagar: $${descuento ? '19360.00' : '24200.00'}\n`;
const confirmacion = (vuelto) =>
  `[CONFIRMADA] Reserva para Cliente de ejemplo.\nVuelto: $${vuelto}\nCupos restantes: 1\n`;
const rechazo = (motivo, cupos = 2) =>
  `${motivo}\nProceso finalizado sin emisión de cobro.\nCupos restantes: ${cupos}\n`;

test('visita para tomar medidas: cobra IVA, confirma y entrega vuelto', () => {
  assert.equal(ejecutar(), cabecera() + factura() + confirmacion('5800.00'));
});
test('visita para revisar una reparación: conserva precio y duración del PDF', () => {
  const servicio = 'Visita para revisar una reparación';
  assert.equal(ejecutar({ servicioSeleccionado: servicio }), cabecera(servicio) + factura() + confirmacion('5800.00'));
});
test('cliente VIP: descuento del 20 % antes del IVA', () => {
  assert.equal(ejecutar({ esClienteVIP: true }), cabecera() + factura(true) + confirmacion('10640.00'));
});
test('cupón original: mismo descuento sin ser VIP', () => {
  assert.equal(ejecutar({ codigoCuponIngresado: 'APicoYPala2026' }), cabecera() + factura(true) + confirmacion('10640.00'));
});
test('VIP y cupón juntos: no se acumula el descuento', () => {
  assert.equal(ejecutar({ esClienteVIP: true, codigoCuponIngresado: 'APicoYPala2026' }), cabecera() + factura(true) + confirmacion('10640.00'));
});
test('cupón desconocido: mantiene tarifa estándar', () => {
  assert.equal(ejecutar({ codigoCuponIngresado: 'NOEXISTE' }), cabecera() + factura() + confirmacion('5800.00'));
});
test('pago exacto: vuelto cero', () => {
  assert.equal(ejecutar({ dineroIngresado: 24200 }), cabecera() + factura() + confirmacion('0.00'));
});
test('pago insuficiente: informa faltante sin consumir cupos ni confirmar', () => {
  assert.equal(ejecutar({ dineroIngresado: 20000 }), cabecera() + factura() + rechazo('[PAGO INSUFICIENTE] Faltan $4200.00.'));
});
test('sin cupos: rechaza sin cobrar', () => {
  assert.equal(ejecutar({ cuposDisponiblesDia: 0 }), cabecera(undefined, 0) + rechazo('[RECHAZADA] No hay cupos disponibles o la agenda está cerrada.', 0));
});
test('agenda cerrada: rechaza sin descontar cupos ni cobrar', () => {
  assert.equal(ejecutar({ agendaAbierta: false }), cabecera() + rechazo('[RECHAZADA] No hay cupos disponibles o la agenda está cerrada.'));
});
test('servicio desconocido: error sin descontar cupos ni cobrar', () => {
  assert.equal(ejecutar({ servicioSeleccionado: 'Servicio inexistente' }), cabecera('Servicio inexistente') + rechazo('[ERROR] El servicio seleccionado no existe.'));
});
