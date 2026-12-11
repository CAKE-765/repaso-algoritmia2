const cantidad = 12

let porcentaje;

if (cantidad >= 10) {
    porcentaje = 15;
}else if (cantidad >= 5) {
    porcentaje = 10;
}else {
    porcentaje = 0;
}

const tipo = cantidad >= 10 ? "mayorista" : "al detal"

console.log(`Cantidad: ${cantidad} | Descuento: ${porcentaje}% | Compra ${tipo}`);

let stock = 50
const ventaDiaria = 8
let totalVendido = 0

for(let i = 1; i <= 7; i++) {
    if(stock < ventaDiaria) {
        console.log(`Dia ${i}: stock insuficiente (${stock}). ¡Hay que reabastecer!`);
        break;
    }
    stock -= ventaDiaria;
    totalVendido += ventaDiaria;

    console.log(`Dia ${i}: se vendieron ${ventaDiaria}, quedan ${stock}`);
}

console.log(`Total vendido: ${totalVendido}`);
