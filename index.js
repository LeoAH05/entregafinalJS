let terror = [
    {nombre: "Stephen King", titulo: "It", precio: 15000},
    {nombre: "Stephen King", titulo: "Si te gusta la oscuridad", precio: 30000},
    {nombre: "Stephen King", titulo: "Cementerio de animales", precio: 10000},
    {nombre: "Stephen King", titulo: "El misterio de salem lot", precio: 10000},
    {nombre: "Paul Tremblay", titulo: "Desaparicion en la roca del diablo", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "Una cabeza llena de fantasmas", precio: 20000},
    {nombre: "Paul Tremblay", titulo: "La cancion del superviviente", precio: 15000},
    {nombre: "Stephen Chbosky", titulo: "Amigo imaginario", precio: 40000},
    {nombre: "Neil Gaiman", titulo: "Coraline", precio: 5000},
];

let fantasia = [
    {nombre: "George R. R. Martin", titulo: "Fuego y sangre.", precio: 50000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, la comunidad del anillo.", precio: 15000},
    {nombre: "Stephen King", titulo: "Cuentos de hadas", precio: 25000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, Las dos torres", precio: 15000},
    {nombre: "JRR Tolkien", titulo: "El señor de los anillos, El retorno del rey", precio: 15000},
    {nombre: "Neil Gaiman", titulo: "El oceano al final del camino", precio: 10000},
    {nombre: "Liliana Badoc", titulo: "Los dias del venado", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias del fuego", precio: 15000},
    {nombre: "Liliana Badoc", titulo: "Los dias de la sombra", precio: 15000},
];

let cienciaFiccion = [
    {nombre: "Stephen King", titulo: "11/22/63", precio: 30000},
    {nombre: "Frank Herbert", titulo: "Duna", precio: 10000},
    {nombre: "George Orwell", titulo: "1984", precio: 5000},
    {nombre: "George RR Martin", titulo: "Una cancion para Lya", precio: 10000},
    {nombre: "George RR Martin", titulo: "Viajeros de la noche", precio: 10000},
    {nombre: "Agustina Bazterrica", titulo: "Cadaver exiquisito", precio: 20000},
    {nombre: "Margaret Atwood", titulo: "El cuento de la criada", precio: 30000},
    {nombre: "George Orwell", titulo: "Rebelion en la granja", precio: 5000},
    {nombre: "Margaret Atwood", titulo: "Oryx y Crake", precio: 20000},
];

let todosLosLibros = [...terror, ...fantasia, ...cienciaFiccion];




let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const formBusqueda = document.querySelector("form.d-flex");
if (formBusqueda) {
    formBusqueda.addEventListener("submit", function(e) {
        e.preventDefault();
        let busqueda = document.querySelector("input[type=search]").value.toLowerCase();
        let resultados = todosLosLibros.filter(libro =>
            libro.titulo.toLowerCase().includes(busqueda) ||
            libro.nombre.toLowerCase().includes(busqueda)
        );
        mostrarResultados(resultados);
    });
}

function mostrarResultados(lista) {
    const contenedor = document.getElementById("resultados");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron resultados</p>";
        return;
    }

    const ul = document.createElement("ul");
    ul.classList.add("list-group");

    lista.forEach(libro => {
        const li = document.createElement("li");
        li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
        li.innerHTML = `
            <span><strong>${libro.titulo}</strong> — ${libro.nombre} — $${libro.precio}</span>
            <button class="btn btn-sm btn-primary btn-agregar">Comprar</button>
        `;
        li.querySelector(".btn-agregar").addEventListener("click", () => {
            const productoExistente = carrito.find(p => p.titulo === libro.titulo);
            if (productoExistente) {
                productoExistente.cantidad++;
            } else {
                carrito.push({...libro, cantidad: 1});
            }
            localStorage.setItem("carrito", JSON.stringify(carrito));
            alert(`Se agregó "${libro.titulo}" al carrito`);
        });
        ul.appendChild(li);
    });

    contenedor.appendChild(ul);
}


function mostrarCarritoHTML() {
    const carritoDiv = document.getElementById("carrito");
    const botonCompra = document.getElementById("iniciar-compra");
    const formCompra = document.getElementById("form-compra");
    const resumenTotal = document.getElementById("resumen-total");

    if (!carritoDiv) return;

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carritoDiv.innerHTML = "";
    if (carrito.length === 0) {
        carritoDiv.innerHTML = "<p>El carrito está vacío</p>";
        if(botonCompra) botonCompra.style.display = "none";
        return;
    }

    const ul = document.createElement("ul");
    ul.classList.add("list-group");

    carrito.forEach((libro, index) => {
        const li = document.createElement("li");
        li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
        li.innerHTML = `
            <span>${libro.titulo} — ${libro.nombre} — $${libro.precio} x ${libro.cantidad}</span>
            <button class="btn btn-sm btn-danger btn-eliminar">Eliminar</button>
        `;
        li.querySelector(".btn-eliminar").addEventListener("click", () => {
            carrito.splice(index, 1);
            localStorage.setItem("carrito", JSON.stringify(carrito));
            mostrarCarritoHTML();
        });
        ul.appendChild(li);
    });

    carritoDiv.appendChild(ul);

    if(botonCompra) botonCompra.style.display = "block";

    
    if(resumenTotal) {
        let total = carrito.reduce((acc, libro) => acc + libro.precio * libro.cantidad, 0);
        let envio = total > 50000 ? 0 : 5000;
        resumenTotal.textContent = `Total: $${total} + Envío: $${envio} = $${total + envio}`;
    }
}


const formulario = document.getElementById("formulario-compra");
if(formulario) {
    document.getElementById("iniciar-compra").addEventListener("click", () => {
        document.getElementById("form-compra").style.display = "block";
        document.getElementById("iniciar-compra").style.display = "none";
    });

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("nombre").value;
        const email = document.getElementById("email").value;
        const telefono = document.getElementById("telefono").value;
        const medioPago = document.getElementById("medioPago").value;

        let total = carrito.reduce((acc, libro) => acc + libro.precio * libro.cantidad, 0);
        let envio = total > 50000 ? 0 : 5000;
        let descuento = medioPago === "transferencia" ? total * 0.15 : 0;
        let totalFinal = total + envio - descuento;

        
        const resumen = document.getElementById("resumen-final");
        resumen.innerHTML = `
            <p>Nombre: ${nombre}</p>
            <p>Email: ${email}</p>
            <p>Teléfono: ${telefono}</p>
            <p>Medio de pago: ${medioPago}</p>
            <p>Total a pagar: $${totalFinal}</p>
        `;

        
        carrito = [];
        localStorage.removeItem("carrito");
        mostrarCarritoHTML();

        
        const btnFinalizar = document.createElement("button");
        btnFinalizar.textContent = "Finalizar Compra";
        btnFinalizar.classList.add("btn","btn-success","mt-2");
        btnFinalizar.addEventListener("click", () => {
            alert("Compra finalizada con éxito");
            document.getElementById("form-compra").style.display = "none";
            btnFinalizar.remove();
            resumen.innerHTML = "";
        });

        resumen.appendChild(btnFinalizar);
    });
}


mostrarCarritoHTML();




