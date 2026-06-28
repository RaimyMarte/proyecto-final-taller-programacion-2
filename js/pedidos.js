document.addEventListener('DOMContentLoaded', () => {
    const contenedorCarrito = document.getElementById('carrito-items');
    const subtotalEl = document.getElementById('subtotal-precio');
    const totalEl = document.getElementById('total-precio');
    const btnProcesar = document.getElementById('btn-procesar-pedido');

    function actualizarVistaCarrito() {
        contenedorCarrito.innerHTML = '';
        
        if (carrito.length === 0) {
            contenedorCarrito.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío actualmente. <br><br> <a href="productos.html" class="btn">Ver Catálogo</a></p>';
            subtotalEl.textContent = '$0.00';
            totalEl.textContent = '$0.00';
            btnProcesar.disabled = true;
            return;
        }

        let subtotal = 0;

        carrito.forEach((item, index) => {
            subtotal += item.precio * item.cantidad;
            
            const itemEl = document.createElement('div');
            itemEl.classList.add('carrito-item');
            
            itemEl.innerHTML = `
                <div class="carrito-item-info">
                    <img src="${item.imagenUrl}" alt="${item.nombre}" class="carrito-item-img">
                    <div>
                        <h4 class="carrito-item-titulo">${item.nombre}</h4>
                        <span class="carrito-item-precio-unitario">$${item.precio.toFixed(2)} c/u</span>
                    </div>
                </div>
                <div class="carrito-item-controles">
                    <div class="carrito-item-cantidad-wrapper">
                        <button class="btn-cantidad desc" data-index="${index}">-</button>
                        <span>${item.cantidad}</span>
                        <button class="btn-cantidad inc" data-index="${index}">+</button>
                    </div>
                    <strong class="carrito-item-precio-total">$${(item.precio * item.cantidad).toFixed(2)}</strong>
                    <button class="btn btn-danger btn-eliminar" data-index="${index}">X</button>
                </div>
            `;
            contenedorCarrito.appendChild(itemEl);
        });

        // Eventos para controles del carrito
        document.querySelectorAll('.btn-cantidad.inc').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                carrito[idx].cantidad++;
                guardarCarrito(); 
                actualizarVistaCarrito();
            });
        });

        document.querySelectorAll('.btn-cantidad.desc').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                if (carrito[idx].cantidad > 1) {
                    carrito[idx].cantidad--;
                } else {
                    carrito.splice(idx, 1);
                }
                guardarCarrito(); 
                actualizarVistaCarrito();
            });
        });

        document.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                carrito.splice(idx, 1);
                guardarCarrito(); 
                actualizarVistaCarrito();
            });
        });

        // Calcular totales
        const costoEnvio = 5.00;
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        totalEl.textContent = `$${(subtotal + costoEnvio).toFixed(2)}`;
        btnProcesar.disabled = false;
    }

    actualizarVistaCarrito();
    
    btnProcesar.addEventListener('click', () => {
        alert('¡Pedido procesado con éxito! Gracias por confiar en FarmaSalud.');
        carrito = []; // Vaciar carrito
        guardarCarrito(); 
        actualizarVistaCarrito();
    });
});
