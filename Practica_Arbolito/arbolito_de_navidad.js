let altura = 7;
let esValido = true;

if (altura < 3 || altura > 20) {
    esValido = false;
    console.log("Error: la altura debe ser un número entero entre 3 y 20.")
}

if (esValido)
{
    for (let fila = 1; fila <= altura; fila ++)
    {
        let linea = "";


    // Los espacios de la izquierda
    for (let espacios = 0; espacios < altura - fila ; espacios ++)
    {
        linea = linea + " ";
    }

    // Los caracteres de la copa
    for (let columna = 0; columna < fila * 2 - 1 ; columna ++)
    {
        linea = linea + "*"
    }
    console.log(linea);
    }

let tronco = "";

for (let espacio = 0; espacio < altura - 2; espacio++){
    tronco = tronco + " ";
}

for (let columna = 0; columna < 3; columna++){
    tronco = tronco + "|";
}

console.log (tronco)
}
