const nombre = "Cuaderno argollado"
const precio = 8500
let stock = 12
const disponible = true 

console.log(`Producto: ${nombre}`);
console.log(`Precio: $${precio}`);
console.log(`Stock: ${stock} unidades`);

console.log(`typeof nombre: ${typeof nombre}`);
console.log(`typeof precio: ${typeof precio}`);
console.log(`typeof disponible: ${typeof disponible}`);

const cantidad = 3

const subtotal = cantidad * precio
const iva = Math.round(subtotal * 0.19) 
const total = subtotal + iva 
stock -= 3

console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);
console.log(`Stock después de la venta: ${stock}`);

const cajas = Math.floor(stock / 5)
const restantes = stock % 5

console.log(`Cajas completas: ${cajas}`);
console.log(`Cuadernos restantes: ${restantes}`);

const esClienteFrecuente = true

const envioGratis = total >= 50000 || esClienteFrecuente

console.log(`¿Envio gratis?: ${envioGratis}`);

console.log(`"5" + 3 -> ${"5" + 3}`);
console.log(`"5" * 3 -> ${"5" * 3}`);
console.log(`"8500" === 8500 -> ${"8500" === 8500}`);



