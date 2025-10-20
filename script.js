const productos = [
    {
        nombre: 'Labubu Bunny Edition',
        descripcion: 'Figura de peluche suave con orejas de conejo y mirada traviesa.',
        precio: 899.99,
        imagen: 'labubu1.png'
    },
    {
        nombre: 'Labubu Pirate Adventure',
        descripcion: 'Versión pirata con accesorios y detalles brillantes.',
        precio: 999.99,
        imagen: 'labubu2.png'
    },
    {
        nombre: 'Labubu Galaxy Dream',
        descripcion: 'Figura de edición espacial con traje brillante y ojos estrellados.',
        precio: 1099.99,
        imagen: 'labubu3.png'
    },
    {
        nombre: 'Labubu Beach Time',
        descripcion: 'Labubu disfrutando del sol y la arena, ideal para verano.',
        precio: 899.99,
        imagen: 'labubu4.png'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;