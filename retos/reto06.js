const inventario = [
    { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
    { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
    { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
    { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
    { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
    { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

inventario.filter(producto => producto.stock < 5).forEach(producto => console.log(`Reabastecer: ${producto.nombre} (${producto.stock})`));

console.log(inventario.filter(producto => producto.categoria === "arte").map(producto => producto.nombre));

console.log(inventario.find(producto => producto.codigo === "P-004").nombre);

console.log(inventario.some(producto => producto.stock === 0));

console.log("Total de unidades:", inventario.reduce((acumulador, producto) => acumulador + producto.stock, 0));

console.log("Valor del inventario: $" + inventario.reduce((acumulador, producto) => acumulador + (producto.precio * producto.stock), 0));

console.log([...inventario].sort((a, b) => a.precio - b.precio).map(producto => producto.nombre).join(" < "));

console.log(inventario[0].nombre);

/*  Comentario: comparación entre los retos 05 y 06
Me parece más fácil de leer el reto 05 porque utiliza ciclos
y permite entender paso a paso cómo se recorren los arreglos.
Sin embargo, el reto 06 permite escribir menos código y resolver
operaciones utilizando métodos de JavaScript. */
