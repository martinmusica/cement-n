import { agregarAlCarrito } from "./funcionesCarrito.js";

export async function renderizarProductos() {

    const contenedor = document.getElementById("contenedor-tarjetas");

    try {

        const respuesta = await fetch("../data/productos.json");
        const productos = await respuesta.json();

        contenedor.innerHTML = "";

        productos.forEach(producto => {

            const card = document.createElement("article");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}">

                <div class="contenido-card">

                    <h2>${producto.nombre}</h2>

                    <p>${producto.descripcion}</p>

                    <h3>$${producto.precio.toLocaleString("es-AR")}</h3>

                    <button class="btn-comprar">
                        Comprar
                    </button>

                </div>
            `;

            const botonComprar = card.querySelector(".btn-comprar");

            botonComprar.addEventListener("click", () => {

                agregarAlCarrito(producto);

                actualizarContador();

            });

            contenedor.appendChild(card);

        });

        actualizarContador();

    } catch (error) {

        console.error(error);

    }

}

export function actualizarContador() {

    const contador = document.getElementById("contador-carrito");

    if (!contador) return;

    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let cantidad = 0;

    carrito.forEach(producto => {

        cantidad += producto.cantidad;

    });

    contador.textContent = cantidad;

}