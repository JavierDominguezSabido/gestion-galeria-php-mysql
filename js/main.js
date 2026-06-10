import navigator from './navigator.js';
import landpage from './landpage.js';
import { renderGaleria } from './galeria.js';
import { renderAuth } from './login.js';
import { renderCarroCompra, renderResumen, renderPago } from './carro_compra.js';
import { renderPerfil } from './perfil.js';
import { renderAdminPanel } from './adminPanel.js';
import { renderFooter } from './footer.js';

const navbar = document.getElementById("navbar");
const app = document.getElementById("app");

navigator(navbar);

const routes = {
  home: landpage,
  galeria: renderGaleria,
  login: renderAuth,
  perfil: (el) => {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    if (!usuario) {
      window.location.hash = 'login';
      return;
    }
   if (usuario.tipo_usuario === 'fotografo') {
    renderPerfil(el);
  } else if (usuario.tipo_usuario === 'admin') {
    renderAdminPanel(el);
    return;
  } else if (usuario.tipo_usuario === 'comprador') {
    renderPerfil(el); 
  } else {
    alert('Tipo de usuario desconocido.');
    window.location.hash = 'home';
  }
},
  carro_compra: renderCarroCompra,
  resumen: renderResumen,   // Añadido
  pago: renderPago,         // Añadido
  admin: (el) => {
  const usuario = JSON.parse(localStorage.getItem('usuario'));
  if (!usuario || usuario.tipo_usuario !== 'admin') {
    alert('Acceso denegado. Solo administradores.');
    window.location.hash = 'home';
   } else {
     renderAdminPanel(el);
   }
  },
};

const renderRoute = () => {
  const hash = window.location.hash.slice(1) || "home";
  app.innerHTML = "";

  // Crear <main> dentro del #app
  const main = document.createElement("main");
  app.appendChild(main);

  // Re-renderiza el navbar en cada cambio de ruta
  navigator(navbar);

  if (routes[hash]) {
    routes[hash](app); // ← aquí se ejecuta renderLogin(app)
  } else {
    app.innerHTML = "<h2>404 - Sección no encontrada</h2>";
  }
};

renderFooter();

window.addEventListener("hashchange", renderRoute);
window.addEventListener("load", renderRoute);