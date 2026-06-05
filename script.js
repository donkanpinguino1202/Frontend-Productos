const API = "http://localhost:8080/productos";

const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tablaProductos");

const btnActualizar = document.getElementById("btnActualizar");
const btnEliminar = document.getElementById("btnEliminar");

let idSeleccionado = null;

listarProductos();

formulario.addEventListener("submit", guardarProducto);
btnActualizar.addEventListener("click", actualizarProducto);
btnEliminar.addEventListener("click", eliminarProducto);

async function guardarProducto(e){
    e.preventDefault();
    const producto = obtenerDatosFormulario();
    if(producto.nombre.trim() === ""){
        alert("El nombre está vacío");
        return;
    }
    if(producto.precio < 0){
        alert("El precio no puede ser negativo");
        return;
    }
    if(producto.cantidad < 0){
        alert("La cantidad no puede ser negativa");
        return;
    }
    await fetch(API, {
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify(producto)
    });
    formulario.reset();
    listarProductos();
    alert("Producto guardado");
}

async function listarProductos(){
    const respuesta = await fetch(API);
    const datos = await respuesta.json();
    tabla.innerHTML = "";
    datos.forEach(producto => {
        tabla.innerHTML += `
            <tr onclick="seleccionarProducto(
                ${producto.id},
                '${producto.codigo}',
                '${producto.nombre}',
                '${producto.descripcion}',
                '${producto.precio}',
                '${producto.cantidad}',
                '${producto.estado}'
            )">

                <td>${producto.id}</td>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.descripcion}</td>
                <td>${producto.precio}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.estado}</td>
            </tr>
        `;
    });
}

async function buscarProducto(){
    const id = document.getElementById("buscarCodigo").value;
    if(id === ""){
        alert("Ingrese un ID");
        return;
    }
    const respuesta = await fetch(`${API}/${id}`);
    if(!respuesta.ok){
        alert("Producto no encontrado");
        return;
    }
    const producto = await respuesta.json();

    seleccionarProducto(
        producto.id,
        producto.codigo,
        producto.nombre,
        producto.descripcion,
        producto.precio,
        producto.cantidad,
        producto.estado
    );
}

function seleccionarProducto(id, codigo, nombre, descripcion, precio, cantidad, estado){
    idSeleccionado = id;
    document.getElementById("codigo").value = codigo;
    document.getElementById("nombre").value = nombre;
    document.getElementById("descripcion").value = descripcion;
    document.getElementById("precio").value = precio;
    document.getElementById("cantidad").value = cantidad;
    document.getElementById("estado").value = estado;
}

async function actualizarProducto(){
    if(idSeleccionado == null){
        alert("Seleccione un producto");
        return;
    }
    const producto = obtenerDatosFormulario();
    await fetch(`${API}/${idSeleccionado}`, {
        method: "PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify(producto)
    });
    formulario.reset();
    listarProductos();
    alert("Producto actualizado");
    idSeleccionado = null;
}

async function eliminarProducto(){
    if(idSeleccionado == null){
        alert("Seleccione un producto");
        return;
    }
    await fetch(`${API}/${idSeleccionado}`, {
        method: "DELETE"
    });
    formulario.reset();
    listarProductos();
    alert("Producto eliminado");
    idSeleccionado = null;
}

function obtenerDatosFormulario(){
    return {
        codigo: document.getElementById("codigo").value,
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        precio: document.getElementById("precio").value,
        cantidad: document.getElementById("cantidad").value,
        estado: document.getElementById("estado").value
    };
}
