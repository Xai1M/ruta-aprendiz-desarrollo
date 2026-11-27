// sistema de calificaciones de estudiantes básico con funciones, ciclos y arreglos

//prompt sistema de calificaciones(por si se desea ingresar calificaciones manualmente)

const prompt = require('prompt-sync')();

function obtenerCalificaciones() {
    const calificaciones = [];
    let continuar = true;

    while (continuar) {
        const calificacion = parseFloat(prompt('Ingrese la calificación del estudiante (0-5): '));
        if (!isNaN(calificacion) && calificacion >= 0 && calificacion <= 5) {
            calificaciones.push(calificacion);
        } else {
            console.log('Por favor, ingrese una calificación válida entre 0 y 5.');
        }
    }
}
// sistema sin prompt
const estudiantes = [
    { nombre: "Carlos", nota: 4.5 },
    { nombre: "Laura", nota: 2.8 },
    { nombre: "Andres", nota: 3.7 },
    { nombre: "Maria", nota: 4.0 },
    { nombre: "Pedro", nota: 2.5 },
    { nombre: "Estiven", nota: 1.0 }
];
function mostrarEstudiantes(lista) {
    console.log("--- calificaciones Estudiantes ---");
    for (let i = 0; i < lista.length; i++) {
        let estudiante = lista[i];
        let estado = estudiante.nota >= 3.0 ? "Aprobó" : "Reprobó";
        
        console.log(`Nombre: ${estudiante.nombre} | Nota: ${estudiante.nota} -> ${estado}`);
    }
}
function calcularPromedio(lista) {
    let sumaNotas = 0;
    for (let i = 0; i < lista.length; i++) {sumaNotas += lista[i].nota;}
    let promedio = sumaNotas / lista.length;
    console.log("\n--- Resultado ---");
    console.log(`El promedio general del grupo es: ${promedio.toFixed(2)}`);
}

mostrarEstudiantes(estudiantes);
calcularPromedio(estudiantes);


// administrar inventario utilizando arrays de objects
const productos = [
    { nombre: "Notebook",   precio: 30000,  cantidad: 3,  categoria: "Papeleria" },
    { nombre: "Carro",     precio: 45000,  cantidad: 10, categoria: "Tecnologia" },
    { nombre: "Portatil",   precio: 650000, cantidad: 2,  categoria: "Tecnologia" },
    { nombre: "Cuaderno",  precio: 8000,   cantidad: 20, categoria: "Papeleria" },
    { nombre: "Lapiz",     precio: 2000,   cantidad: 4,  categoria: "Papeleria" },
    { nombre: "Impresora", precio: 420000, cantidad: 1,  categoria: "Tecnologia" },
    { nombre: "Resma Papel", precio: 15000, cantidad: 12, categoria: "Papeleria" },
    { nombre: "Computadora", precio: 380000, cantidad: 6, categoria: "Tecnologia" }
];
//map()
const inventario = productos.map(producto => {
    return {
        nombre: producto.nombre,
        precio: producto.precio,
       categoria: producto.categoria,
         cantidad: producto.cantidad,
    };
});
//filter()
const bajoinventario = inventario.filter(producto => producto.cantidad < 5);
const valorInventario = inventario.map(producto => {
    return {
        nombre: producto.nombre,
        valorTotal: producto.precio * producto.cantidad
    };
});
const bajoInventario = inventario.filter(producto => producto.cantidad < 5);

//  find()
const buscado = productos.find(p => p.nombre === "Carro");
console.log("=== Valor total por producto ===");
console.table(valorInventario);
console.log("\n=== Productos con bajo inventario (menos de 5 unidades) ===");
console.table(bajoInventario);
console.log("\n=== Producto buscado: Carro ===");
console.log(buscado);


// Sistema de ventas de una tienda
const ventas = [
    { vendedor: "Carlos", producto: "Teclado",   cantidad: 2, precio: 80000 },
    { vendedor: "Laura",  producto: "Mouse",     cantidad: 3, precio: 45000 },
    { vendedor: "Carlos", producto: "Monitor",   cantidad: 1, precio: 650000 },
    { vendedor: "Andres", producto: "Audifonos", cantidad: 2, precio: 120000 },
    { vendedor: "Laura",  producto: "Camara",    cantidad: 1, precio: 200000 }
];
function calcularTotalVentas(venta) {
    return venta.cantidad * venta.precio;
}
const ventasContTotal = ventas.map(venta => ({
    ...venta,
    total: calcularTotalVentas(venta)
}));
const ingresosTotales = ventasContTotal.reduce((acumulador, venta) => {
    return acumulador + venta.total;
}, 0);
const ventasGrandes = ventasContTotal.filter(venta => venta.total > 100000);
const porVendedor = ventasContTotal.reduce((acc, venta) => {
    acc[venta.vendedor] = (acc[venta.vendedor] || 0) + venta.total;
    return acc;
}, {});
console.log("=== Total de cada venta ===");
console.table(ventasContTotal.map(venta => ({
    vendedor: venta.vendedor,
    producto: venta.producto,
    total: venta.total
})));
console.log("\n=== Ingresos generales ===");
console.log(`$${ingresosTotales.toLocaleString("es-CO")}`);

console.log("\n=== Ventas superiores a $100.000 ===");
console.table(ventasGrandes.map(venta => ({
    vendedor: venta.vendedor,
    producto: venta.producto,
    total: venta.total
})));

console.log("\n=== Total por vendedor ===");
console.table(porVendedor);

console.warn("\n=== Fin del sistema de ventas ===");