import {
    obtenerCarrito,
    guardarCarrito,
    vaciarCarritoStorage
} from "./storage.js";

export function agregarAlCarrito(producto) {

    const carrito = obtenerCarrito();

    const existente = carrito.find(item => item.id === producto.id);

    if (existente) {

        existente.cantidad++;

    } else {

        carrito.push({
            ...producto,
            cantidad: 1
        });

    }

    guardarCarrito(carrito);

}

export function eliminarDelCarrito(idProducto) {

    const carrito = obtenerCarrito().filter(
        producto => producto.id !== idProducto
    );

    guardarCarrito(carrito);

}

export function aumentarCantidad(idProducto) {

    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => item.id === idProducto
    );

    if (producto) {

        producto.cantidad++;

    }

    guardarCarrito(carrito);

}

export function disminuirCantidad(idProducto) {

    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => item.id === idProducto
    );

    if (!producto) return;

    if (producto.cantidad > 1) {

        producto.cantidad--;

    } else {

        const nuevoCarrito = carrito.filter(
            item => item.id !== idProducto
        );

        guardarCarrito(nuevoCarrito);

        return;
    }

    guardarCarrito(carrito);

}

export function vaciarCarrito() {

    vaciarCarritoStorage();

}