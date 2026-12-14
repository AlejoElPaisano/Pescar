// ==========================================================================
// DATOS Y REGLAS DEL NEGOCIO (A PLOMO - HERRERÍA A DOMICILIO)
// ==========================================================================
const NOMBRE_NEGOCIO = 'A Plomo';
const PRECIO_BASE = 20000;
const DURACION_MINUTOS = 60;
const IVA_PORCENTAJE = 0.21;
const DESCUENTO_PORCENTAJE = 0.20;
const CODIGO_CUPON_VALIDO = 'APicoYPala2026';

// Lista simulada de clientes VIP habilitados para verificación por nombre
const CLIENTES_VIP_HABILITADOS = ['Alejo Martínez', 'Yera Duarte', 'Camila Ferro'];

const NOMBRES_MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];

let cuposDisponibles = 7;
let ultimoTotalMostrado = null;
const reservasRegistradas = [];

// Estado de navegación del calendario (mes/año actual en hora local)
const fechaHoyInicial = new Date();
let mesVista = fechaHoyInicial.getMonth();
let anioVista = fechaHoyInicial.getFullYear();

// ==========================================================================
// SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================================================
const formularioTurno = document.querySelector('#formTurno');
const contenedorMensaje = document.querySelector('#mensajeConfirmacion');
const contenedorError = document.querySelector('#mensajeError');
const panelReserva = document.querySelector('#panelReserva');
const colDatosReserva = document.querySelector('.reserva-col-datos');

const inputNombre = document.querySelector('#nombre');
const inputEmail = document.querySelector('#email');
const inputTelefono = document.querySelector('#telefono');
const inputServicio = document.querySelector('#servicio');
const inputFecha = document.querySelector('#fecha');
const inputHora = document.querySelector('#hora');
const inputCupon = document.querySelector('#cupon');
const checkVip = document.querySelector('#esVip');

const bloqueVerificacionVip = document.querySelector('#verificacionVip');
const inputNombreVip = document.querySelector('#nombreVip');
const btnVerificarVip = document.querySelector('#btnVerificarVip');
const estadoVip = document.querySelector('#estadoVip');

const estadoCupon = document.querySelector('#estadoCupon');
const cuposHero = document.querySelector('#cuposHero');

const resumenServicio = document.querySelector('#resumenServicio');
const resumenFechaHora = document.querySelector('#resumenFechaHora');
const resumenBeneficio = document.querySelector('#resumenBeneficio');
const resumenBase = document.querySelector('#resumenBase');
const filaDescuento = document.querySelector('#filaDescuento');
const resumenDescuento = document.querySelector('#resumenDescuento');
const resumenIva = document.querySelector('#resumenIva');
const resumenTotal = document.querySelector('#resumenTotal');

const tarjetasServicio = document.querySelectorAll('.tarjeta-servicio');
const botonesElegirServicio = document.querySelectorAll('.btn-elegir-servicio');
const botonesOpcionServicio = document.querySelectorAll('.opcion-servicio');
const tarjetasTrabajo = document.querySelectorAll('.tarjeta-trabajo');
const btnIrReparacion = document.querySelector('#btnIrReparacion');
const chipsHorarios = document.querySelectorAll('.chip-hora');

const mesCalendario = document.querySelector('#mesCalendario');
const diasCalendario = document.querySelector('#diasCalendario');
const btnMesAnterior = document.querySelector('#btnMesAnterior');
const btnMesSiguiente = document.querySelector('#btnMesSiguiente');
const btnSubir = document.querySelector('#btnSubir');

// ==========================================================================
// UTILIDADES DE FORMATO, FECHA LOCAL Y NORMALIZACIÓN
// ==========================================================================
function formatearPesos(monto) {
  return '$' + monto.toLocaleString('es-AR');
}

function formatearFechaISO(anio, mes, dia) {
  return `${anio}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

function formatearFechaLatina(fechaISO) {
  if (!fechaISO) return '';
  const partes = fechaISO.split('-');
  if (partes.length !== 3) return fechaISO;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function obtenerFechaHoyLocal() {
  const hoy = new Date();
  return formatearFechaISO(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
}

function esFinDeSemana(fechaISO) {
  if (!fechaISO) return false;
  const partes = fechaISO.split('-').map(Number);
  if (partes.length !== 3) return false;
  const fechaLocal = new Date(partes[0], partes[1] - 1, partes[2]);
  const diaSemana = fechaLocal.getDay();
  return diaSemana === 0 || diaSemana === 6; // 0 = Domingo, 6 = Sábado
}

function normalizarTexto(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function escaparHtml(texto) {
  const elemento = document.createElement('div');
  elemento.textContent = texto;
  return elemento.innerHTML;
}

function reiniciarAnimacion(elemento, claseAnimacion) {
  elemento.classList.remove(claseAnimacion);
  void elemento.offsetWidth;
  elemento.classList.add(claseAnimacion);
}

// ==========================================================================
// VERIFICACIÓN DE CLIENTE VIP POR NOMBRE
// ==========================================================================
function esNombreVipVerificado() {
  if (!checkVip.checked) return false;
  const ingresado = normalizarTexto(inputNombreVip.value);
  if (ingresado === '') return false;

  return CLIENTES_VIP_HABILITADOS.some(function (nombreVip) {
    return normalizarTexto(nombreVip) === ingresado;
  });
}

function actualizarEstadoVipUI() {
  if (!checkVip.checked) {
    bloqueVerificacionVip.classList.add('oculta');
    estadoVip.textContent = '';
    estadoVip.className = 'estado-campo';
    return false;
  }

  bloqueVerificacionVip.classList.remove('oculta');
  const ingresado = inputNombreVip.value.trim();

  if (ingresado === '') {
    estadoVip.textContent = 'Ingresá tu nombre y apellido para validar el beneficio VIP.';
    estadoVip.className = 'estado-campo aviso';
    return false;
  }

  if (esNombreVipVerificado()) {
    estadoVip.textContent = 'Cliente VIP verificado: 20% de descuento habilitado.';
    estadoVip.className = 'estado-campo valido';
    return true;
  }

  estadoVip.textContent = 'No figurás en el listado de clientes VIP verificados. Se aplica tarifa estándar.';
  estadoVip.className = 'estado-campo aviso';
  return false;
}

// ==========================================================================
// CÁLCULO EN VIVO DE TARIFA Y ORDEN DE VISITA
// ==========================================================================
function calcularTarifa(cuponIngresado, vipVerificado) {
  const cuponLimpio = cuponIngresado.trim();
  const cuponEsValido = cuponLimpio === CODIGO_CUPON_VALIDO;
  const aplicaDescuento = vipVerificado === true || cuponEsValido;

  const descuento = aplicaDescuento ? PRECIO_BASE * DESCUENTO_PORCENTAJE : 0;
  const subtotal = PRECIO_BASE - descuento;
  const iva = subtotal * IVA_PORCENTAJE;
  const total = subtotal + iva;

  return {
    precioBase: PRECIO_BASE,
    descuento,
    subtotal,
    iva,
    total,
    aplicaDescuento,
    cuponEsValido,
    cuponLimpio
  };
}

function actualizarResumenTarifa(animarTotal) {
  const vipVerificado = actualizarEstadoVipUI();
  const calculo = calcularTarifa(inputCupon.value, vipVerificado);
  const cambioElPrecio = ultimoTotalMostrado !== null && calculo.total !== ultimoTotalMostrado;
  ultimoTotalMostrado = calculo.total;

  resumenBase.textContent = formatearPesos(calculo.precioBase);
  resumenIva.textContent = formatearPesos(calculo.iva);
  resumenTotal.textContent = formatearPesos(calculo.total);

  if (calculo.aplicaDescuento) {
    resumenDescuento.textContent = '-' + formatearPesos(calculo.descuento);
    filaDescuento.classList.remove('oculta');
  } else {
    filaDescuento.classList.add('oculta');
  }

  // Mensajes de cupón sin revelar el código válido
  if (calculo.cuponLimpio === '') {
    estadoCupon.textContent = '';
    estadoCupon.className = 'estado-campo';
  } else if (calculo.cuponEsValido) {
    estadoCupon.textContent = 'Cupón válido aplicado: 20% de descuento.';
    estadoCupon.className = 'estado-campo valido';
  } else {
    estadoCupon.textContent = 'Cupón no reconocido. Verificá mayúsculas y caracteres.';
    estadoCupon.className = 'estado-campo aviso';
  }

  // Actualizar resumen de la Orden de Visita (columna derecha)
  resumenServicio.textContent = inputServicio.value || 'Sin seleccionar';

  if (inputFecha.value && inputHora.value) {
    resumenFechaHora.textContent = `${formatearFechaLatina(inputFecha.value)} · ${inputHora.value} hs`;
  } else if (inputFecha.value) {
    resumenFechaHora.textContent = `${formatearFechaLatina(inputFecha.value)} · Elegir hora`;
  } else {
    resumenFechaHora.textContent = 'A definir (Lun a Vie)';
  }

  if (calculo.cuponEsValido && vipVerificado) {
    resumenBeneficio.textContent = '20% OFF (VIP / cupón, no acumulable)';
  } else if (vipVerificado) {
    resumenBeneficio.textContent = '20% OFF (Cliente VIP verificado)';
  } else if (calculo.cuponEsValido) {
    resumenBeneficio.textContent = '20% OFF (Cupón promocional)';
  } else {
    resumenBeneficio.textContent = 'Tarifa estándar';
  }

  if (animarTotal === true && cambioElPrecio) {
    reiniciarAnimacion(resumenTotal, 'rebote-precio');
  }
}

function actualizarIndicadorCupos() {
  const etiqueta = cuposDisponibles === 1 ? '1 cupo disponible' : `${cuposDisponibles} cupos disponibles`;
  cuposHero.textContent = etiqueta;
}

function resaltarServicioSeleccionado(nombreServicio) {
  tarjetasServicio.forEach(function (tarjeta) {
    const coincide = tarjeta.dataset.servicio === nombreServicio;
    tarjeta.classList.toggle('seleccionada', coincide);
    if (coincide) {
      reiniciarAnimacion(tarjeta, 'seleccionada');
    }
  });

  botonesOpcionServicio.forEach(function (opcion) {
    opcion.classList.toggle('activo', opcion.dataset.servicio === nombreServicio);
  });
}

function seleccionarServicioYIrAFormulario(servicioElegido) {
  inputServicio.value = servicioElegido;
  resaltarServicioSeleccionado(servicioElegido);
  actualizarResumenTarifa(true);

  panelReserva.scrollIntoView({ behavior: 'smooth', block: 'start' });
  reiniciarAnimacion(colDatosReserva, 'resaltar-rebote');
}

// ==========================================================================
// CALENDARIO INTERACTIVO SOLO DE LUNES A VIERNES
// ==========================================================================
function renderizarCalendario() {
  const hoyISO = obtenerFechaHoyLocal();
  const hoyDate = new Date();
  const mesActualSistema = hoyDate.getMonth();
  const anioActualSistema = hoyDate.getFullYear();

  mesCalendario.textContent = `${NOMBRES_MESES[mesVista]} ${anioVista}`;
  btnMesAnterior.disabled = anioVista === anioActualSistema && mesVista === mesActualSistema;

  const primerDiaMes = new Date(anioVista, mesVista, 1);
  // Convertir domingo (0) -> 6, lunes (1) -> 0 ... sábado (6) -> 5
  const offsetInicio = (primerDiaMes.getDay() + 6) % 7;
  const totalDiasMes = new Date(anioVista, mesVista + 1, 0).getDate();

  diasCalendario.innerHTML = '';

  for (let i = 0; i < offsetInicio; i++) {
    const celdaVacia = document.createElement('span');
    celdaVacia.className = 'cal-vacio';
    celdaVacia.setAttribute('aria-hidden', 'true');
    diasCalendario.appendChild(celdaVacia);
  }

  for (let dia = 1; dia <= totalDiasMes; dia++) {
    const fechaISO = formatearFechaISO(anioVista, mesVista, dia);
    const fechaObj = new Date(anioVista, mesVista, dia);
    const diaSemana = fechaObj.getDay();
    const esSabadoODomingo = diaSemana === 0 || diaSemana === 6;
    const esPasado = fechaISO < hoyISO;

    const btnDia = document.createElement('button');
    btnDia.type = 'button';
    btnDia.className = 'cal-dia';
    btnDia.textContent = String(dia);

    if (esSabadoODomingo) {
      btnDia.classList.add('fin-de-semana');
      btnDia.disabled = true;
      btnDia.title = 'Cerrado sábados y domingos (solo lunes a viernes)';
    } else if (esPasado) {
      btnDia.disabled = true;
      btnDia.title = 'Fecha pasada';
    } else {
      btnDia.title = `Seleccionar ${formatearFechaLatina(fechaISO)}`;
      if (fechaISO === hoyISO) {
        btnDia.classList.add('hoy');
      }
      if (inputFecha.value === fechaISO) {
        btnDia.classList.add('seleccionado');
      }

      btnDia.addEventListener('click', function () {
        inputFecha.value = fechaISO;
        // Si el horario previamente elegido ya quedó ocupado en esta fecha, limpiarlo
        const horaOcupada = reservasRegistradas.some(function (reserva) {
          return reserva.fechaISO === fechaISO && reserva.hora === inputHora.value;
        });
        if (horaOcupada) {
          inputHora.value = '';
        }
        renderizarCalendario();
        actualizarEstadoChipsHorarios();
        actualizarResumenTarifa(false);
      });
    }

    diasCalendario.appendChild(btnDia);
  }
}

btnMesAnterior.addEventListener('click', function () {
  if (btnMesAnterior.disabled) return;
  mesVista--;
  if (mesVista < 0) {
    mesVista = 11;
    anioVista--;
  }
  renderizarCalendario();
});

btnMesSiguiente.addEventListener('click', function () {
  mesVista++;
  if (mesVista > 11) {
    mesVista = 0;
    anioVista++;
  }
  renderizarCalendario();
});

// ==========================================================================
// CHIPS INTERACTIVOS DE HORARIO
// ==========================================================================
function actualizarEstadoChipsHorarios() {
  const fechaActual = inputFecha.value;
  const horaActual = inputHora.value;

  chipsHorarios.forEach(function (chip) {
    const horaChip = chip.dataset.hora;
    const ocupado = fechaActual !== '' && reservasRegistradas.some(function (reserva) {
      return reserva.fechaISO === fechaActual && reserva.hora === horaChip;
    });

    chip.disabled = ocupado;
    chip.classList.toggle('activo', !ocupado && horaActual === horaChip);
    chip.title = ocupado ? 'Horario ya reservado para esa fecha' : `Seleccionar ${horaChip} hs`;
  });
}

chipsHorarios.forEach(function (chip) {
  chip.addEventListener('click', function () {
    if (chip.disabled) return;
    inputHora.value = chip.dataset.hora;
    actualizarEstadoChipsHorarios();
    actualizarResumenTarifa(false);
  });
});

// ==========================================================================
// INTERACCIÓN DE CATÁLOGO, TRABAJOS, REPARACIONES Y VIP
// ==========================================================================
botonesElegirServicio.forEach(function (boton) {
  boton.addEventListener('click', function () {
    seleccionarServicioYIrAFormulario(boton.dataset.servicio);
  });
});

botonesOpcionServicio.forEach(function (opcion) {
  opcion.addEventListener('click', function () {
    inputServicio.value = opcion.dataset.servicio;
    resaltarServicioSeleccionado(opcion.dataset.servicio);
    actualizarResumenTarifa(true);
  });
});

tarjetasTrabajo.forEach(function (tarjeta) {
  tarjeta.addEventListener('click', function () {
    seleccionarServicioYIrAFormulario(tarjeta.dataset.servicio);
  });
});

if (btnIrReparacion) {
  btnIrReparacion.addEventListener('click', function () {
    seleccionarServicioYIrAFormulario('Visita para revisar una reparación');
  });
}

inputCupon.addEventListener('input', function () {
  actualizarResumenTarifa(true);
});

checkVip.addEventListener('change', function () {
  if (checkVip.checked && inputNombreVip.value.trim() === '' && inputNombre.value.trim() !== '') {
    inputNombreVip.value = inputNombre.value.trim();
  }
  if (!checkVip.checked) {
    inputNombreVip.value = '';
  }
  actualizarResumenTarifa(true);
});

inputNombreVip.addEventListener('input', function () {
  actualizarResumenTarifa(true);
});

btnVerificarVip.addEventListener('click', function () {
  actualizarResumenTarifa(true);
  if (esNombreVipVerificado()) {
    reiniciarAnimacion(bloqueVerificacionVip, 'verificacion-vip');
  }
});

// ==========================================================================
// REVELADO AL SCROLL
// ==========================================================================
function iniciarAnimacionScroll() {
  const secciones = document.querySelectorAll('.revelar');
  if (!('IntersectionObserver' in window) || secciones.length === 0) {
    secciones.forEach(function (sec) {
      sec.classList.add('visible');
    });
    return;
  }

  function revelarVisibles() {
    secciones.forEach(function (sec) {
      if (sec.classList.contains('visible')) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        sec.classList.add('visible');
      }
    });
  }

  document.body.classList.add('revelar-activo');
  const observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.01 }
  );

  secciones.forEach(function (seccion) {
    observador.observe(seccion);
  });

  window.addEventListener('scroll', revelarVisibles, { passive: true });
  revelarVisibles();
}

function iniciarBotonSubir() {
  if (!btnSubir) return;

  function actualizarVisibilidadBotonSubir() {
    btnSubir.classList.toggle('visible', window.scrollY > 360);
  }

  btnSubir.addEventListener('click', function () {
    const prefiereMovimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefiereMovimientoReducido ? 'auto' : 'smooth'
    });
  });

  window.addEventListener('scroll', actualizarVisibilidadBotonSubir, { passive: true });
  actualizarVisibilidadBotonSubir();
}

// ==========================================================================
// ESCUCHADOR DE EVENTOS (SUBMIT DEL FORMULARIO)
// ==========================================================================
function mostrarError(mensaje) {
  contenedorError.textContent = mensaje;
  contenedorError.classList.remove('oculta');
  reiniciarAnimacion(contenedorError, 'animar-error');
}

function ocultarError() {
  contenedorError.textContent = '';
  contenedorError.classList.add('oculta');
}

formularioTurno.addEventListener('submit', function (evento) {
  // 1. Prevenir la recarga automática de la página
  evento.preventDefault();
  ocultarError();

  // 2. Capturar los valores ingresados en los campos
  const nombre = inputNombre.value.trim();
  const email = inputEmail.value.trim();
  const telefono = inputTelefono.value.trim();
  const servicio = inputServicio.value;
  const fecha = inputFecha.value;
  const hora = inputHora.value;
  const cupon = inputCupon.value.trim();
  const vipVerificado = esNombreVipVerificado();

  // Validaciones operativas específicas
  if (!servicio) {
    mostrarError('Por favor elegí un tipo de visita (tomar medidas o revisar una reparación).');
    return;
  }

  if (!fecha) {
    mostrarError('Por favor seleccioná un día hábil (lunes a viernes) en el calendario.');
    return;
  }

  if (esFinDeSemana(fecha)) {
    mostrarError('Solo atendemos de lunes a viernes. Seleccioná un día hábil en el calendario.');
    return;
  }

  if (fecha < obtenerFechaHoyLocal()) {
    mostrarError('La fecha elegida ya pasó. Seleccioná hoy o un día hábil próximo.');
    return;
  }

  if (!hora) {
    mostrarError('Por favor elegí un horario disponible para tu visita.');
    return;
  }

  if (!nombre || !email || !telefono) {
    mostrarError('Por favor completá todos tus datos de contacto antes de confirmar.');
    return;
  }

  if (cuposDisponibles <= 0) {
    mostrarError('Agenda completa por el momento. No quedan cupos disponibles.');
    return;
  }

  const turnoDuplicado = reservasRegistradas.some(function (reserva) {
    return reserva.fechaISO === fecha && reserva.hora === hora;
  });

  if (turnoDuplicado) {
    mostrarError(`El horario ${hora} hs del ${formatearFechaLatina(fecha)} ya fue reservado. Elegí otro horario.`);
    return;
  }

  const tarifa = calcularTarifa(cupon, vipVerificado);

  // 3. Crear el objeto literal que agrupa la reserva
  const nuevaReserva = {
    id: Date.now(),
    negocio: NOMBRE_NEGOCIO,
    cliente: nombre,
    email: email,
    telefono: telefono,
    servicio: servicio,
    duracionMinutos: DURACION_MINUTOS,
    fecha: formatearFechaLatina(fecha),
    fechaISO: fecha,
    hora: hora,
    cupon: tarifa.cuponEsValido ? CODIGO_CUPON_VALIDO : 'Sin cupón',
    esClienteVIP: vipVerificado,
    precioBase: tarifa.precioBase,
    descuento: tarifa.descuento,
    subtotal: tarifa.subtotal,
    iva: tarifa.iva,
    precioFinal: tarifa.total,
    estado: 'Confirmado'
  };

  // Actualizar agenda en memoria
  reservasRegistradas.push(nuevaReserva);
  cuposDisponibles--;
  actualizarIndicadorCupos();

  // 4. Imprimir la reserva en la consola del desarrollador para verificación
  console.log('✅ Nueva reserva capturada en JavaScript:', nuevaReserva);

  // 5. Renderizar el mensaje de confirmación dinámicamente en pantalla
  mostrarConfirmacion(nuevaReserva);

  // 6. Limpiar los casilleros del formulario y restaurar estado visual
  formularioTurno.reset();
  inputServicio.value = '';
  inputFecha.value = '';
  inputHora.value = '';
  resaltarServicioSeleccionado('');
  renderizarCalendario();
  actualizarResumenTarifa(false);
  actualizarEstadoChipsHorarios();
});

// ==========================================================================
// FUNCIÓN PARA RENDERIZAR LA CONFIRMACIÓN EN EL DOM
// ==========================================================================
function mostrarConfirmacion(reserva) {
  const detalleDescuento = reserva.descuento > 0
    ? `<li><strong>Descuento (20%):</strong> <span class="mono">-${formatearPesos(reserva.descuento)}</span></li>`
    : '';

  const codigoTexto = `#${reserva.id}`;

  contenedorMensaje.innerHTML = `
    <div class="confirmacion-cabecera">
      <span class="confirmacion-icono" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </span>
      <h3>¡Turno Confirmado con Éxito!</h3>
    </div>
    <p>Gracias <strong>${escaparHtml(reserva.cliente)}</strong>, registramos tu visita de herrería en <strong>${escaparHtml(reserva.negocio)}</strong>.</p>
    <ul class="confirmacion-lista">
      <li><strong>Servicio:</strong> <span>${escaparHtml(reserva.servicio)} (${reserva.duracionMinutos} min)</span></li>
      <li><strong>Fecha y horario:</strong> <span class="mono">${escaparHtml(reserva.fecha)} · ${escaparHtml(reserva.hora)} hs</span></li>
      <li><strong>Contacto:</strong> <span>${escaparHtml(reserva.email)} | ${escaparHtml(reserva.telefono)}</span></li>
      <li><strong>Precio base:</strong> <span class="mono">${formatearPesos(reserva.precioBase)}</span></li>
      ${detalleDescuento}
      <li><strong>IVA (21%):</strong> <span class="mono">${formatearPesos(reserva.iva)}</span></li>
      <li><strong>Total a pagar:</strong> <span class="mono"><strong>${formatearPesos(reserva.precioFinal)}</strong></span></li>
      <li><strong>Código de Reserva:</strong> <span class="mono">${codigoTexto}</span></li>
    </ul>
    <div class="confirmacion-pie">
      <p class="confirmacion-nota">Estado: ${escaparHtml(reserva.estado)}. Guardá tu código para el día de la visita.</p>
      <div class="confirmacion-acciones">
        <button type="button" class="btn-copiar-codigo" id="btnCopiarCodigo">Copiar código</button>
        <button type="button" class="btn-nuevo-turno" id="btnNuevoTurno">Agendar otro turno</button>
      </div>
    </div>
  `;

  contenedorMensaje.classList.remove('oculta');
  reiniciarAnimacion(contenedorMensaje, 'animar-rebote');
  contenedorMensaje.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  const btnCopiarCodigo = document.querySelector('#btnCopiarCodigo');
  if (btnCopiarCodigo) {
    btnCopiarCodigo.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codigoTexto).catch(function () {});
      }
      btnCopiarCodigo.textContent = '¡Código copiado!';
      setTimeout(function () {
        btnCopiarCodigo.textContent = 'Copiar código';
      }, 2000);
    });
  }

  const btnNuevoTurno = document.querySelector('#btnNuevoTurno');
  if (btnNuevoTurno) {
    btnNuevoTurno.addEventListener('click', function () {
      contenedorMensaje.classList.add('oculta');
      inputNombre.focus();
    });
  }
}

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
actualizarIndicadorCupos();
renderizarCalendario();
actualizarResumenTarifa(false);
actualizarEstadoChipsHorarios();
iniciarAnimacionScroll();
iniciarBotonSubir();
