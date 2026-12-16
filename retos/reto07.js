class Producto {
    constructor(codigo, nombre, precio, stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
    describir() {
        return `${this.codigo} | ${this.nombre} | ${this.precio} | ${this.stock} uds`
    }
    estaDisponible() {
        return this.stock > 0;
    }
    vender(cantidad) {
        if(cantidad > this.stock) {
            throw new Error(`Stock insuficiente de ${this.nombre}: hay ${this.stock}`);
        }
        this.stock = this.stock - cantidad;

        return this.stock;
    }

}

const cuaderno = new Producto("P-001", "Cuaderno argollado", 8500, 12);

const lapiz = new Producto("P-002", "Lápiz HB", 1200, 40);

const colores = new Producto("P-004", "Colores x12", 14500, 0);

console.log(cuaderno.describir());

console.log(colores.describir());

console.log(cuaderno.vender(2));

console.log(lapiz.stock);

try {
    colores.vender(1);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

const catalogo = [cuaderno, lapiz, colores]

console.log(catalogo.filter(producto => producto.estaDisponible()).map(producto => producto.nombre));

/* COMENTARIO: Diferencia entre clase e instancia

Una clase es como un molde que permite crear objetos.
Una instancia es cada objeto creado a partir de ese molde.

Ejemplo: una clase sería un plano para construir automóviles.
Cada automóvil construido siguiendo ese plano sería una instancia. */
