//VARIABLES 
const carritoSrvr = document.querySelector("#carrito");
const listaCursosSrvr = document.querySelector("#lista-cursos");
const contenedorCarritoSrvr = document.querySelector("#lista-carrito tbody");
const vaciarCarritoSrvr = document.querySelector("#vaciar-carrito");
let articulosCarritoSrvr = [];

//EVENTOS 
cargarEventListenersSrvr();

function cargarEventListenersSrvr() {
    listaCursosSrvr.addEventListener("click", agregarCursoSrvr);
    carritoSrvr.addEventListener("click", eliminarCursoSrvr);
    vaciarCarritoSrvr.addEventListener("click", () => {
        articulosCarritoSrvr = []; 
        limpiarHTMLSrvr();        
        actualizarTotalSrvr();     
    });
}

//FUNCIONES 
function agregarCursoSrvr(e) {
    e.preventDefault();
    if (e.target.classList.contains("agregar-carrito")) {
        const cursoSeleccionadoSrvr = e.target.parentElement.parentElement;
        leerDatosCursoSrvr(cursoSeleccionadoSrvr);
    }
}

function leerDatosCursoSrvr(cursoSrvr) {
    const infoCursoSrvr = {
        imagen: cursoSrvr.querySelector("img").src,
        titulo: cursoSrvr.querySelector("h4").textContent,
        precio: parseFloat(cursoSrvr.querySelector(".precio span").textContent.replace("$", "")),
        id: cursoSrvr.querySelector(".agregar-carrito").getAttribute("data-id"),
        cantidad: 1
    };
    const existeSrvr = articulosCarritoSrvr.some(curso => curso.id === infoCursoSrvr.id);
    if (existeSrvr) {
        articulosCarritoSrvr = articulosCarritoSrvr.map(curso => {
            if (curso.id === infoCursoSrvr.id) {
                curso.cantidad++;
                return curso;
            } else {
                return curso;
            }
        });
    } else {
        articulosCarritoSrvr = [...articulosCarritoSrvr, infoCursoSrvr];
    }
    carritoHTMLSrvr();
}

function eliminarCursoSrvr(e) {
    if (e.target.classList.contains("borrar-curso")) {
        const cursoIdSrvr = e.target.getAttribute("data-id");
        articulosCarritoSrvr = articulosCarritoSrvr.filter(curso => curso.id !== cursoIdSrvr);
        carritoHTMLSrvr();
    }
}

// Muestra el carrito en HTML
function carritoHTMLSrvr() {
    limpiarHTMLSrvr();
    articulosCarritoSrvr.forEach(curso => {
        const { imagen, titulo, precio, cantidad, id } = curso;
        const rowSrvr = document.createElement("tr");
        rowSrvr.innerHTML = `
            <td><img src="${imagen}" width="100"></td>
            <td>${titulo}</td>
            <td>$${precio.toFixed(2)}</td>
            <td>${cantidad}</td>
            <td><a href="#" class="borrar-curso" data-id="${id}">X</a></td>
        `;
        contenedorCarritoSrvr.appendChild(rowSrvr);
    });
    actualizarTotalSrvr();
}

// Limpia el HTML del carrito
function limpiarHTMLSrvr() {
    contenedorCarritoSrvr.innerHTML = "";
}

// Calcula y muestra el total
function actualizarTotalSrvr() {
    const totalSrvr = articulosCarritoSrvr.reduce((acum, curso) => acum + curso.precio * curso.cantidad, 0);
    const totalExistente = document.querySelector("#total-carrito-srvr");
    if (totalExistente) totalExistente.remove();
    const totalRowSrvr = document.createElement("tr");
    totalRowSrvr.id = "total-carrito-srvr";
    totalRowSrvr.innerHTML = `
        <td colspan="3"><strong>Total</strong></td>
        <td colspan="2"><strong>$${totalSrvr.toFixed(2)}</strong></td>
    `;
    contenedorCarritoSrvr.appendChild(totalRowSrvr);
}
