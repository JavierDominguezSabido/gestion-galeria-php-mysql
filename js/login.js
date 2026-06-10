export function renderAuth(container) {
  container.innerHTML = `
    <section id="auth" class="section active">
      <div class="form-container">
        <div class="auth-toggle">
          <button id="showLogin">Iniciar Sesión</button>
          <button id="showRegister">Registrarse</button>
        </div>

        <div id="loginSection" class="auth-section">
          <h2>Iniciar Sesión</h2>
          <input type="email" id="loginEmail" placeholder="Email">
          <input type="password" id="loginPassword" placeholder="Contraseña">
          <button id="loginBtn">Entrar</button>
          <p class="error-message" id="loginError"></p>
        </div>

        <div id="registerSection" class="auth-section hidden">
          <h2 id="registerTitle">Registro</h2>
          <div id="roleSelection">
            <p>¿Cómo deseas registrarte?</p>
            <button id="buyerBtn">Como Comprador</button>
            <button id="artistBtn">Como Fotógrafo</button>
          </div>
          <form id="registerForm" class="hidden">
            <input type="hidden" id="regTipoUsuario">
            <input type="text" id="regNombre" placeholder="Nombre">
            <input type="text" id="regApellido1" placeholder="Primer apellido">
            <input type="text" id="regApellido2" placeholder="Segundo apellido (opcional)">
            <input type="email" id="regEmail" placeholder="Email">
            <input type="password" id="regPassword" placeholder="Contraseña">
            <select id="regPais">
              <option value="">Selecciona país</option>
              <option value="España">España</option>
              <option value="México">México</option>
              <option value="Argentina">Argentina</option>
            </select>
            <button type="button" id="registerBtn">Registrarse</button>
            <p class="error-message" id="registerError"></p>
          </form>
        </div>
      </div>
    </section>
  `;

  // Toggle entre login y registro
  const loginSection = document.getElementById('loginSection');
  const registerSection = document.getElementById('registerSection');
  document.getElementById('showLogin').addEventListener('click', () => {
    loginSection.classList.remove('hidden');
    registerSection.classList.add('hidden');
  });
  document.getElementById('showRegister').addEventListener('click', () => {
    loginSection.classList.add('hidden');
    registerSection.classList.remove('hidden');
  });

  // Lógica de login
  document.getElementById('loginBtn').addEventListener('click', () => {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    fetch('php/login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        const destinoProtegido = localStorage.getItem('destinoProtegido');
        if (destinoProtegido === 'artistas') {
          if (data.usuario.tipo_usuario !== 'fotografo') {
            alert('Acceso denegado.');
            localStorage.removeItem('destinoProtegido');
            window.location.hash = 'home';
          } else {
            localStorage.removeItem('destinoProtegido');
            window.location.hash = 'artistas';
          }
        } else {
          window.location.hash = 'perfil';
        }
      } else {
        document.getElementById('loginError').textContent = data.message;
      }
    })
    .catch(() => {
      document.getElementById('loginError').textContent = 'Error de conexión';
    });
  });

  // Registro
  const registerForm = document.getElementById('registerForm');
  const roleSelection = document.getElementById('roleSelection');
  const tipoUsuarioInput = document.getElementById('regTipoUsuario');
  const registerTitle = document.getElementById('registerTitle');

  localStorage.removeItem('tipo_usuario');
  const storedTipoUsuario = localStorage.getItem('tipo_usuario');
  if (storedTipoUsuario) {
    tipoUsuarioInput.value = storedTipoUsuario;
    registerForm.classList.remove('hidden');
    roleSelection.classList.add('hidden');
    registerTitle.textContent = `Registro como ${storedTipoUsuario === 'comprador' ? 'Comprador' : 'Fotógrafo'}`;
  }

  document.getElementById('buyerBtn').addEventListener('click', () => {
    tipoUsuarioInput.value = 'comprador';
    registerTitle.textContent = 'Registro como Comprador';
    localStorage.setItem('tipo_usuario', 'comprador');
    roleSelection.classList.add('hidden');
    registerForm.classList.remove('hidden');
  });

  document.getElementById('artistBtn').addEventListener('click', () => {
    tipoUsuarioInput.value = 'fotografo';
    registerTitle.textContent = 'Registro como Fotógrafo';
    localStorage.setItem('tipo_usuario', 'fotografo');
    roleSelection.classList.add('hidden');
    registerForm.classList.remove('hidden');
  });

  document.getElementById('registerBtn').addEventListener('click', () => {
    const nombre = document.getElementById('regNombre').value;
    const apellido1 = document.getElementById('regApellido1').value;
    const apellido2 = document.getElementById('regApellido2').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const pais = document.getElementById('regPais').value;
    const tipo_usuario = tipoUsuarioInput.value;

    if (!tipo_usuario) {
      document.getElementById('registerError').textContent = 'Por favor selecciona un tipo de usuario';
      return;
    }

    fetch('php/register.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, apellido1, apellido2, email, password, pais, tipo_usuario })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert('Registro exitoso');
        localStorage.removeItem('tipo_usuario');
        window.location.hash = 'login';
      } else {
        document.getElementById('registerError').textContent = data.message;
      }
    })
    .catch(() => {
      document.getElementById('registerError').textContent = 'Error al registrar';
    });
  });
}
