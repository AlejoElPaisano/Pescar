# Módulo 4 — Motor lógico de A Plomo

Simulación por consola de una reserva de visita de herrería, basada en el PDF del módulo 1 y `../Modulo 2/motor_turnos.js`. No es un sistema real de cobros ni una agenda persistente.

## Ejecutar

Desde la carpeta raíz `Pescar`, con Node.js instalado:

```bash
node "Modulo 4/app.js"
node --test "Modulo 4/app.test.cjs"
```

El ejemplo tiene $30000 ingresados, precio base de $20000 e IVA de $4200: confirma con total de $24200, vuelto de $5800 y 1 cupo restante.

## Archivos

- [prompt-contexto-total.md](prompt-contexto-total.md): texto literal del prompt con los cuatro bloques obligatorios.
- [app.js](app.js): código generado con ayuda de ChatGPT, revisado y probado.
- [app.test.cjs](app.test.cjs): pruebas automatizadas auxiliares. Su sintaxis es más avanzada; no forma parte del motor solicitado ni hace falta copiarla en la entrega del código.

## Qué conserva y qué agrega

| Origen | Regla |
| --- | --- |
| Módulo 1 | A Plomo; tomar medidas o revisar una reparación; $20000 base y 60 minutos por visita. |
| Módulos 1 y 2 | Disponibilidad de cupos y descuento único del 20 % por VIP o cupón. |
| Decisión para el módulo 4 | Cupón exacto `APicoYPala2026`, tomado del PDF original. |
| Módulo 2 | Agenda abierta e IVA del 21 % aplicado después del descuento. |
| Módulo 4 | Selección del servicio, dinero ingresado, vuelto y faltante; confirmación y consumo del cupo solamente con pago suficiente. |

Con descuento, la cuenta es $20000 − $4000 + $3360 de IVA = $19360. El cupón distingue mayúsculas y minúsculas.

## Cómo leer el código

1. Las constantes fijan los precios y porcentajes; las variables `let` simulan los datos de una reserva.
2. `if / else if / else` busca el servicio. El `else` final informa un servicio inexistente.
3. `&&` exige cupos y agenda abierta; `||` permite el descuento por VIP o por cupón, sin acumularlo.
4. Se calcula descuento, subtotal, IVA y total.
5. `dineroIngresado >= precioFinalTotal` habilita la confirmación y el vuelto. Si falta dinero, el cupo no cambia.

Para experimentar, cambiá los datos simulados al inicio de `app.js` y volvé a ejecutarlo. Cada ejecución comienza desde esos valores; no guarda reservas.

## Entrega: lo que falta completar

- Incorporar el prompt completo y el contenido de `app.js` al documento de entrega.
- Redactar **con tus palabras un párrafo de exactamente tres renglones**. Todavía no está escrito: es la auditoría humana solicitada por el campus.
  - Renglón 1: explicá qué decide `if / else if / else` según el servicio.
  - Renglón 2: explicá cómo se comprueban disponibilidad y dinero suficiente.
  - Renglón 3: explicá por qué no confirmar ni descontar cupos ante un rechazo protege la operación.
- Revisar los tres renglones en el documento final: el ajuste visual depende del ancho de la página y de la fuente.
- Versionar y publicar en GitHub después de revisar. No se realizaron commits ni publicaciones automáticamente.

Antes de un futuro commit, revisar `git status` y seleccionar únicamente los archivos que correspondan; evitar `git add .` si hay prácticas o cambios ajenos a esta entrega.
