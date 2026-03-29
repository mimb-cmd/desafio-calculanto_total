let precio = 400000;  /* consultar por LET ??????*/ 

// cantidad inicial
let cantidad = 0;

// seleccionar elementos
let precioSpan = document.querySelector(".precio-inicial");
let cantidadSpan = document.querySelector(".cantidad");
let totalSpan = document.querySelector(".valor-total");

// mostrar precio inicial
precioSpan.innerHTML = precio;

// función aumentar
function aumentar() {
    cantidad = cantidad + 1;
    cantidadSpan.innerHTML = cantidad;
    calcularTotal();
}

// función disminuir
function disminuir() {
    cantidad = cantidad - 1;
    if (cantidad < 0) {
        cantidad = 0;
    }
    cantidadSpan.innerHTML = cantidad;
    calcularTotal();
}

// calcular total
function calcularTotal() {
    let total = cantidad * precio;
    totalSpan.innerHTML = total;
}