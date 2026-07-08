document.addEventListener("DOMContentLoaded", async () => {

    const contenedor = document.getElementById("contenedor-inicio");

    if (!contenedor) return;

    try {

        const respuesta = await fetch("./data/productos.json");

        const productos = await respuesta.json();

        contenedor.innerHTML = "";

        productos.slice(0, 3).forEach(producto => {

            const card = document.createElement("article");

            card.classList.add("card");

            card.innerHTML = `

                <img src="${producto.imagen.replace("../", "./")}" alt="${producto.nombre}">

                <div class="contenido-card">

                    <h2>${producto.nombre}</h2>

                    <p>${producto.descripcion}</p>

                    <h3>$${producto.precio.toLocaleString("es-AR")}</h3>

                    <a href="./pages/productos.html">

                        <button class="btn-comprar">

                            Ver producto

                        </button>

                    </a>

                </div>

            `;

            contenedor.appendChild(card);

        });

    } catch (error) {

        console.error("Error al cargar los productos:", error);

    }

});