let ultimoIdAñadido = null; // Fuera de renderGaleria para mantener estado

export function renderGaleria() {
  const main = document.querySelector("main");
  main.innerHTML = `
    <section class="hero-galeria">
      <h1>Explora la Galería</h1>
      <p>Descubre fotografías únicas de nuestros artistas.</p>
    </section>

    <section class="filtros-galeria">
      <input type="text" id="busqueda-texto" placeholder="Buscar por título o palabra clave...">
      <select id="filtro-categoria">
        <option value="">Todas las categorías</option>
      </select>
      <select id="precioFiltro">
        <option value="">Ordenar por precio</option>
        <option value="asc">Menor a mayor</option>
        <option value="desc">Mayor a menor</option>
      </select>
      <select id="fechaFiltro">
        <option value="">Ordenar por fecha</option>
        <option value="recientes">Más recientes</option>
        <option value="antiguas">Más antiguas</option>
      </select>
    </section>

    <section class="galeria-container-publica">
      <p>Cargando imágenes...</p>
    </section>
  `;

  let todasLasImagenes = [];
  let paginaActual = 1;
  const imagenesPorPagina = 16;

  cargarCategorias();
  cargarImagenes();

  // Listeners para filtros
  document.getElementById("busqueda-texto").addEventListener("input", () => {
    paginaActual = 1;
    aplicarFiltros();
  });

  document.getElementById("filtro-categoria").addEventListener("change", () => {
    paginaActual = 1;
    aplicarFiltros();
  });

  document.getElementById("precioFiltro").addEventListener("change", () => {
    paginaActual = 1;
    aplicarFiltros();
  });

  document.getElementById("fechaFiltro").addEventListener("change", () => {
    paginaActual = 1;
    aplicarFiltros();
  });

  function cargarCategorias() {
    fetch("http://localhost/L25_GestionGaleria/php/obtener_categorias.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const select = document.getElementById("filtro-categoria");
          data.categorias.forEach(cat => {
            const option = document.createElement("option");
            option.value = cat.id_categoria;
            option.textContent = cat.nombre_categoria;
            select.appendChild(option);
          });
        } else {
          console.error("Error al cargar categorías:", data.message);
        }
      })
      .catch(err => console.error("Error de conexión:", err));
  }

  function cargarImagenes() {
    fetch("http://localhost/L25_GestionGaleria/php/obtener_imagenes_usuarios.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          todasLasImagenes = data.imagenes;
          aplicarFiltros();
        } else {
          mostrarError("No se pudieron cargar las imágenes.");
        }
      })
      .catch(() => {
        mostrarError("Error de conexión al cargar las imágenes.");
      });
  }

  function aplicarFiltros() {
    const texto = document.getElementById("busqueda-texto").value.toLowerCase();
    const categoria = document.getElementById("filtro-categoria").value;
    const precioOrden = document.getElementById("precioFiltro").value;
    const fechaOrden = document.getElementById("fechaFiltro").value;

    let filtradas = todasLasImagenes.filter(img => {
      const coincideTexto =
        img.titulo.toLowerCase().includes(texto) ||
        (img.descripcion && img.descripcion.toLowerCase().includes(texto)) ||
        (img.palabras_clave && img.palabras_clave.toLowerCase().includes(texto));

      const coincideCategoria = categoria === "" || img.id_categoria == categoria;

      return coincideTexto && coincideCategoria;
    });

    if (precioOrden) {
      filtradas.sort((a, b) =>
        precioOrden === "asc"
          ? parseFloat(a.precio_base) - parseFloat(b.precio_base)
          : parseFloat(b.precio_base) - parseFloat(a.precio_base)
      );
    } else if (fechaOrden) {
      filtradas.sort((a, b) =>
        fechaOrden === "recientes"
          ? new Date(b.fecha_subida) - new Date(a.fecha_subida)
          : new Date(a.fecha_subida) - new Date(b.fecha_subida)
      );
    }

    mostrarImagenes(filtradas);
  }

  function mostrarImagenes(imagenes) {
    const contenedor = document.querySelector(".galeria-container-publica");
    contenedor.innerHTML = "";

    if (imagenes.length === 0) {
      contenedor.innerHTML = "<p>No se encontraron resultados.</p>";
      return;
    }

    const inicio = (paginaActual - 1) * imagenesPorPagina;
    const fin = inicio + imagenesPorPagina;
    const imagenesPagina = imagenes.slice(inicio, fin);

    imagenesPagina.forEach(img => {
      const card = document.createElement("div");
      card.className = "imagen-card";
      card.dataset.id = img.id_fotografia;
      card.dataset.autor = img.autor;

      card.innerHTML = `
      <img src="http://localhost/L25_GestionGaleria/${img.ruta_archivo}" alt="${img.titulo}">
      <h4 class="titulo">${img.titulo}</h4>
      <p class="descripcion">${img.descripcion || ""}</p>
      <p><strong>By: ${img.autor}</strong></p>
      `;

      contenedor.appendChild(card);
    });

    mostrarControlesPaginacion(imagenes.length);
  }

function mostrarControlesPaginacion(totalImagenes) {
  let contenedor = document.querySelector(".paginacion");
  if (!contenedor) {
    contenedor = document.createElement("div");
    contenedor.className = "paginacion";
    document.querySelector("main").appendChild(contenedor);
  }

  contenedor.innerHTML = "";
  const totalPaginas = Math.ceil(totalImagenes / imagenesPorPagina);
  if (totalPaginas <= 1) return;

  const wrapper = document.createElement("div");
  wrapper.className = "paginacion-wrapper";

  // Botón anterior
  const btnPrev = document.createElement("button");
  btnPrev.textContent = "Anterior";
  btnPrev.disabled = paginaActual === 1;
  btnPrev.onclick = () => {
    if (paginaActual > 1) {
      paginaActual--;
      aplicarFiltros();
    }
  };
  wrapper.appendChild(btnPrev);

  // Botón página actual (solo visual, sin evento)
  const pageIndicator = document.createElement("button");
  pageIndicator.textContent = `Página ${paginaActual}`;
  pageIndicator.disabled = true;
  pageIndicator.className = "indicador";
  wrapper.appendChild(pageIndicator);

  // Botón siguiente
  const btnNext = document.createElement("button");
  btnNext.textContent = "Siguiente";
  btnNext.disabled = paginaActual === totalPaginas;
  btnNext.onclick = () => {
    if (paginaActual < totalPaginas) {
      paginaActual++;
      aplicarFiltros();
    }
  };
  wrapper.appendChild(btnNext);

  contenedor.appendChild(wrapper);
}

  function mostrarError(msg) {
    const contenedor = document.querySelector(".galeria-container-publica");
    contenedor.innerHTML = `<p>${msg}</p>`;
  }

  document.querySelector("main").addEventListener("click", async (e) => {
    const imagen = e.target.closest(".imagen-card");
    if (!imagen) return;

    const id = imagen.dataset.id;
    if (!id) return;

    try {
      const res = await fetch(`php/obtener_imagen_id.php?id_fotografia=${id}`);
      const data = await res.json();

      if (data.success) {
        mostrarModalImagen(data.imagen);
      } else {
        alert("No se pudo cargar la imagen.");
      }
    } catch (error) {
      console.error("Error al obtener la imagen:", error);
      alert("Error al cargar la imagen.");
    }
  });

  function mostrarModalImagen(imagen) {
    console.log("Imagen recibida para modal:", imagen);
    const modal = document.createElement("div");
    modal.classList.add("modal-imagen");

    const contenido = document.createElement("div");
    contenido.classList.add("modal-contenido");
    contenido.dataset.id = imagen.id_fotografia;
    contenido.dataset.precio = imagen.precio_base;

    contenido.innerHTML = `
      <img src="./assets/x.png" alt="Cerrar" class="exit" style="cursor:pointer; width:20px; height:20px;">
      <img src="http://localhost/L25_GestionGaleria/${imagen.ruta_archivo}" alt="${imagen.titulo}" style="max-width:90vw; max-height:70vh;">
      <h1 class="titulo">${imagen.titulo}</h1>
      <p class="descripcion"><strong>Descripción: </strong>${imagen.descripcion}</p>      
      <p class="Autor"><strong>Autor: </strong>${imagen.autor || 'Desconocido'}</p>
      <p><strong>Precio: </strong> ${imagen.precio_base} €</p>
      <button class="carrito">añadir al carrito</button>
    `;

    modal.appendChild(contenido);
    document.body.appendChild(modal);

    document.body.style.overflow = 'hidden';

    contenido.querySelector(".exit").addEventListener("click", () => {
      modal.remove();
      document.body.style.overflow = '';
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
        document.body.style.overflow = '';
      }
    });
  }

  // Manejo del carrito con protección contra clic rápido repetido
  document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("carrito")) {
      e.stopPropagation();

      const card = e.target.closest(".modal-contenido");
      if (!card) return;

      const imgTag = card.querySelectorAll("img")[1];

      const producto = {
        id: card.dataset.id,
        name: card.querySelector("h1")?.textContent || "",
        desc: card.querySelector(".descripcion")?.textContent || "",
        price: parseFloat(card.dataset.precio),
        img: imgTag?.src || "",
      };

      // Evitar añadir varias veces rápido el mismo producto
      if (producto.id === ultimoIdAñadido) return;
      ultimoIdAñadido = producto.id;
      setTimeout(() => { ultimoIdAñadido = null; }, 1000);

      addToCart(producto);

      const modal = document.querySelector(".modal-imagen");
      if (modal) {
        modal.remove();
        document.body.style.overflow = '';
      }

      mostrarAlerta("Producto añadido al carrito");
    }
  });

 function addToCart(producto) {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  if (!usuario) {
    alert("Debes iniciar sesión para añadir productos al carrito.");
    return;
  }

  const carritoKey = `carrito_${usuario.id}`;
  let cart = JSON.parse(localStorage.getItem(carritoKey)) || [];

  const existente = cart.find((item) => item.id === producto.id);

  if (existente) {
    existente.qty += 1;
  } else {
    cart.push({ ...producto, qty: 1 });
  }

  localStorage.setItem(carritoKey, JSON.stringify(cart));
}

  function mostrarAlerta(mensaje) {
    const alerta = document.createElement("div");
    alerta.textContent = mensaje;
    alerta.style.position = "fixed";
    alerta.style.top = "20px";
    alerta.style.left = "50%";
    alerta.style.transform = "translateX(-50%)";
    alerta.style.backgroundColor = "#333";
    alerta.style.color = "#fff";
    alerta.style.padding = "10px 20px";
    alerta.style.borderRadius = "5px";
    alerta.style.zIndex = "1000";
    alerta.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    document.body.appendChild(alerta);

    setTimeout(() => {
      alerta.remove();
    }, 2000);
  }
}