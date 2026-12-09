# Prompt de Contexto Total — A Plomo

El siguiente bloque es el texto del prompt utilizado para generar `app.js` con ChatGPT.

```text
1. Rol y objetivo
Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
Necesito el código de lógica principal para app.js de A Plomo, mi plataforma de turnos para una herrería y servicios a domicilio. Basate en mi proyecto del módulo 1 y en el motor de turnos del módulo 2, sin inventar servicios ni cambiar los precios.

2. Contexto de datos de entrada
- Declara una constante nombreNegocio con el valor "A Plomo".
- El catálogo contiene "Visita para tomar medidas" y "Visita para revisar una reparación". Ambas duran 60 minutos y cuestan $20000 de precio base cada una. Declara una constante de precio para cada servicio.
- Usa variables let para simular nombreCliente, servicioSeleccionado, dineroIngresado, cuposDisponiblesDia, agendaAbierta, esClienteVIP y codigoCuponIngresado.
- Para la simulación inicial usa "Cliente de ejemplo", "Visita para tomar medidas", $30000 ingresados, 2 cupos, agenda abierta, cliente no VIP y cupón vacío.
- Conserva el IVA del 21 % del módulo 2 y el descuento del 20 % por ser VIP o ingresar el cupón válido "APicoYPala2026". Este cupón es el del PDF original del módulo 1 y es el elegido para esta etapa.

3. Reglas lógicas de negocio (algoritmo)
- Selecciona el precio del servicio con if / else if / else. En el else final muestra un error si el servicio no existe; no confirmes la reserva, no cobres ni consumas cupos.
- Para un servicio válido, verifica cuposDisponiblesDia > 0 y agendaAbierta === true. Si no se cumplen ambas condiciones, rechaza sin cobrar ni consumir cupos.
- Si el cliente es VIP o ingresó exactamente "APicoYPala2026", aplica un único descuento del 20 %, aunque se cumplan ambas condiciones. En otro caso, aplica tarifa estándar.
- Calcula el IVA del 21 % sobre el precio ya descontado y súmalo para obtener el total, como en el motor del módulo 2.
- Compara dineroIngresado con el total. Si alcanza (incluido el pago exacto), confirma la reserva, descuenta un solo cupo, calcula el vuelto y muestra la confirmación y el vuelto por consola.
- Si no alcanza, muestra por consola cuánto dinero falta; no confirmes, no cobres ni consumas cupos.
- Muestra el cliente, el servicio, los cupos iniciales y finales, y el desglose del precio cuando haya disponibilidad. Para una reserva no confirmada, informa que el proceso finalizó sin emisión de cobro.

4. Restricciones técnicas
- Devuelve JavaScript puro ejecutable con Node.js y mensajes en español por console.log.
- Usa camelCase, const, let, operadores aritméticos, comparaciones estrictas, operadores lógicos y condicionales básicos.
- Agrega comentarios explicativos cortos y muestra los importes con dos decimales usando toFixed(2), como en el módulo 2.
- No uses funciones avanzadas, arrays, objetos de negocio, clases, librerías, DOM, prompt(), alert(), bases de datos ni llamadas a servicios externos.
- Es una simulación con datos definidos al inicio: no implementes una agenda real, pagos reales ni persistencia.
```
