export function renderFooter() {
  const footer = document.createElement('footer');
  footer.classList.add('footer-salita');

  footer.innerHTML = `
    <div class="footer-container">
      <div class="footer-columns">
        <!-- Logo y descripción -->
        <div class="footer-col">
          <div class="footer-logo">
            <img src="./assets/logo.png" alt="Logo Salita de Estar" />
            <h2>SALITA DE ESTAR</h2>
          </div>
          <p class="footer-description">
            "Espacio de arte para compartir, descubrir y conectar con artistas y obras únicas."
          </p>
        </div>

        <!-- Navegación rápida -->
        <div class="footer-col">
          <h4>Navegación rápida</h4>
          <ul>
            <li><a href="#home">Inicio</a></li>
            <li><a href="#galeria">Nuestra colección</a></li>
            <li><a href="#galeria">Artistas</a></li>
            <li><a href="#login">Inicia sesión</a></li>
            <li><a href="#login">Vender en Salita de Estar</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <!-- Soporte y legal -->
        <div class="footer-col">
          <h4>Soporte y legal</h4>
          <ul>
            <li><a href="#faq">Preguntas frecuentes (FAQ)</a></li>
            <li><a href="#terminos">Términos y condiciones</a></li>
            <li><a href="#privacidad">Política de privacidad</a></li>
            <li><a href="#devoluciones">Política de devoluciones</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-copy">
        © 2025 SALITA DE ESTAR. Todos los derechos reservados.
      </div>
    </div>
  `;

  document.body.appendChild(footer);
}
