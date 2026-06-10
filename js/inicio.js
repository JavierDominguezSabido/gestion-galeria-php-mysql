const inicio = (container) => {
  container.innerHTML = `
    <section class="hero">
      <div class="hero-content">
        <h1>Bienvenidos a Salita de Estar</h1>
        <p>Un espacio para compartir arte, fotografía y creatividad.</p>
      </div>
    </section>
    <h2 class="titulo-carrusel">Imágenes destacadas de esta semana</h2>
    <section id="inicioCarrusel"></section>
  `;

  const carruselContainer = container.querySelector('#inicioCarrusel');

  fetch('/L25_GestionGaleria/uploads/carrusel.json')
    .then(res => {
      if (!res.ok) throw new Error('Archivo carrusel.json no encontrado o inaccesible');
      return res.json();
    })
    .then(imagenes => {
      if (!Array.isArray(imagenes) || imagenes.length === 0) {
        carruselContainer.innerHTML = '<p>No hay imágenes seleccionadas para mostrar.</p>';
        return;
      }

      carruselContainer.innerHTML = imagenes.slice(0, 3).map(img => `
        <div class="imagen-carrusel">
          <img src="${img.ruta}" alt="Imagen carrusel" />
          <p>Fotógrafo: ${img.autor}</p>
        </div>
      `).join('');
    })
    .catch(error => {
      carruselContainer.innerHTML = `<p>Error al cargar las imágenes del carrusel.</p>`;
      console.error('Error fetch carrusel:', error);
    });
};

export default inicio;
