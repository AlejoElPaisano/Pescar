# Extracción de efectivo en un cajero automático

## Algoritmo

1. Iniciar con PIN correcto `7777` y saldo de $100.000.
2. Pedir el PIN. Si es incorrecto, informar el error y finalizar.
3. Si es correcto, pedir el monto a retirar.
4. Verificar que sea un número mayor que cero. Si no lo es, informar el motivo del rechazo y finalizar.
5. Verificar que no supere el saldo. Si lo supera, informar saldo insuficiente y finalizar.
6. Si cumple las condiciones, descontar el monto y mostrar el saldo restante.
7. Finalizar.

## Pseudocódigo

Ver [cajero-automatico.txt](cajero-automatico.txt).
