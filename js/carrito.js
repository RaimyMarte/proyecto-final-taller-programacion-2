let carrito = JSON.parse(localStorage.getItem('farmaSaludCarrito')) || [];

// Esta función es llamada cada vez que se agrega, modifica o elimina un producto
function guardarCarrito() {
    localStorage.setItem('farmaSaludCarrito', JSON.stringify(carrito));
}
