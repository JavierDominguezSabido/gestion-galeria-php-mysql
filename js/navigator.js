const navigator = (father) => {
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  const rightButtons = [
    `<button class="nav-btn" data-section="galeria">Galería</button>`
  ];

  if (usuario) {
    rightButtons.push(`<button class="nav-btn" data-section="perfil">Mi cuenta</button>`);
  } else {
    rightButtons.push(`<button class="nav-btn" data-section="login">Iniciar Sesión</button>`);
  }

  rightButtons.push(`<button class="nav-btn" data-section="carro_compra">Mi cesta</button>`);

  father.innerHTML = `
    <nav class="navbar">
      <div class="navbar-content">
        <div class="navbar-left-column">
          <img src="./assets/logo.png" alt="Logo" class="navbar-logo center-logo" id="brandHome">
          <span class="navbar-brand" id="brandHome" style="cursor: pointer;">SALITA DE ESTAR</span>
        </div>

        <div class="navbar-right-column">
          ${rightButtons.join('')}
        </div>
      </div>
    </nav>
  `;

  // Click en "Salita de Estar" vuelve al home
  const brandHome = father.querySelector('#brandHome');
  if (brandHome) {
    brandHome.addEventListener('click', () => {
      window.location.hash = 'home';
    });
  }

  // Acciones de los botones del menú
  const menuButtons = father.querySelectorAll('.nav-btn');
  menuButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.getAttribute('data-section');
      window.location.hash = section;
    });
  });
};

export default navigator;
