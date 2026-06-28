document.addEventListener('DOMContentLoaded', () => {
    const contenedorProductos = document.getElementById('lista-productos');
    const filtroCategoria = document.getElementById('categoria-filter');

    renderizarProductos(farmaciaData.productos);

    filtroCategoria.addEventListener('change', (e) => {
        const categoria = e.target.value;
        if (categoria === 'todos') {
            renderizarProductos(farmaciaData.productos);
        } else {
            const filtrados = farmaciaData.productos.filter(p => p.categoria === categoria);
            renderizarProductos(filtrados);
        }
    });

    function renderizarProductos(productos) {
        contenedorProductos.innerHTML = '';
        
        if (productos.length === 0) {
            contenedorProductos.innerHTML = '<p>No se encontraron productos en esta categoría.</p>';
            return;
        }

        productos.forEach(producto => {
            const card = document.createElement('div');
            card.classList.add('producto-card');
            
            card.innerHTML = `
                <img src="${producto.imagenUrl}" alt="${producto.nombre}" class="producto-img">
                <div class="producto-info">
                    <span class="producto-categoria">${producto.categoria}</span>
                    <h3 class="producto-nombre">${producto.nombre}</h3>
                    <p class="producto-desc">${producto.descripcion}</p>
                    <div class="producto-precio">$${producto.precio.toFixed(2)}</div>
                    <button class="btn btn-agregar" data-id="${producto.id}">Agregar al Carrito</button>
                </div>
            `;
            
            contenedorProductos.appendChild(card);
        });

        // Agregar listeners a los nuevos botones
        document.querySelectorAll('.btn-agregar').forEach(btn => {
            btn.addEventListener('click', agregarAlCarrito);
        });
    }

    // Función para agregar al carrito
    function agregarAlCarrito(e) {
        const idProducto = parseInt(e.target.getAttribute('data-id'));
        const producto = farmaciaData.productos.find(p => p.id === idProducto);
        
        if (producto) {
            // Revisar si ya existe
            const itemExistente = carrito.find(item => item.id === idProducto);
            
            if (itemExistente) {
                itemExistente.cantidad += 1;
            } else {
                carrito.push({ ...producto, cantidad: 1 });
            }
            
            guardarCarrito(); // Esta función viene de carrito.js
            
            // Efecto visual de boton de agregar al carrito
            const btn = e.target;
            const originalText = btn.textContent;
            btn.textContent = '¡Agregado!';
            btn.style.backgroundColor = 'var(--success-color)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
            }, 1000);
        }
    }
});
