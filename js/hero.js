function loadHeroCSS() {
  const existingLink = document.querySelector('link[href*="hero.css"]');
  if (!existingLink) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = './css/hero.css'; // Ajusta la ruta según tu estructura
    document.head.appendChild(link);
  }
}

export function renderHero(container) {
  loadHeroCSS(); // ← Carga el CSS dinámicamente

  const hero = document.createElement('section');
  hero.className = 'hero';

  hero.innerHTML = `
    <div class="hero-content">
      <h1>Cada imagen cuenta una historia.<br>Descúbrelas en Salita de estar.</h1>
      <p>Encuentra la fotografía ideal en nuestra colección o conviértete<br>en parte de nuestra comunidad de artistas.</p>
      <div class="hero-buttons">
        <button class="primary" id="btnGaleria">Explora la Galería</button>
        <button class="secondary" id="btnVender">Empieza a Vender</button>
      </div>
    </div>
  `;

  container.appendChild(hero);

  // Añadir comportamiento de navegación
  const btnGaleria = hero.querySelector('#btnGaleria');
  const btnVender = hero.querySelector('#btnVender');

  if (btnGaleria) {
    btnGaleria.addEventListener('click', () => {
      window.location.hash = 'galeria';
    });
  }

  if (btnVender) {
    btnVender.addEventListener('click', () => {
      window.location.hash = 'login'; 
    });
  }
}

