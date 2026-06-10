const formatoEuro = (valor) =>
  valor.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

const calculateTotals = (cart) => {
  let subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let envio = subtotal > 50 || subtotal === 0 ? 0 : 5.0;
  let iva = subtotal * 0.21;
  let total = subtotal + envio + iva;
  return { subtotal, envio, iva, total };
};

const renderCarroCompra = (father) => {
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  if (!usuario) {
    father.innerHTML = `
      <div class="alert alert-warning text-center mt-5">
        <p>Debes iniciar sesión para acceder al carrito de compras.</p>
        <a href="#login" class="btn btn-primary">Iniciar sesión</a>
      </div>
    `;
    return;
  }

  const carritoKey = `carrito_${usuario.id}`;
  let cart = JSON.parse(localStorage.getItem(carritoKey)) || [];

  father.innerHTML = `
    <div class="cart-container container my-5">
      <header class="cart-header">
        <button class="back-btn btn btn-light" id="go-galeria" title="Volver a galería">←</button>
        <h2>Carrito de Compras <span id="cart-count-badge" class="badge bg-primary"></span></h2>
      </header>
      <ul class="cart-items" id="cart-items"></ul>
      <section class="cart-summary" id="cart-summary"></section>
      <footer class="cart-actions">
        <button class="continue-btn btn btn-outline-secondary" id="seguir-comprando">
        Seguir comprando
        </button>
        <button class="checkout-btn btn btn-success" id="pagar-ahora">
        Pagar ahora
        </button>
      </footer>
    </div>
  `;

  function renderCart() {
    const cartItems = father.querySelector('#cart-items');
    const cartCountBadge = father.querySelector('#cart-count-badge');
    cartItems.innerHTML = '';
    cartCountBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cart.length === 0) {
      cartItems.innerHTML = `
        <li class="cart-empty">
          <span style="font-size:2.5rem;">🛒</span>
          <p>Tu carrito está vacío.</p>
        </li>
      `;
      father.querySelector('#cart-summary').innerHTML = '';
      return;
    }

    cart.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.dataset.id = item.id;
      li.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p class="cart-item-desc">${item.desc || ''}</p>
          <div class="cart-item-qty">
            <button class="qty-btn btn btn-outline-secondary btn-sm" data-action="decrease" title="Quitar uno">−</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-btn btn btn-outline-secondary btn-sm" data-action="increase" title="Agregar uno">+</button>
          </div>
        </div>
        <div class="cart-item-actions">
          <p class="cart-item-total">${formatoEuro(item.price * item.qty)}</p>
          <button class="remove-btn btn btn-danger btn-sm" data-action="remove" title="Eliminar producto">🗑️</button>
        </div>
      `;
      cartItems.appendChild(li);
    });

    const totals = calculateTotals(cart);
    father.querySelector('#cart-summary').innerHTML = `
      <div class="cart-summary-box">
        <p>Subtotal: <strong>${formatoEuro(totals.subtotal)}</strong></p>
        <p>Envío: <strong>${totals.envio === 0 ? 'Gratis' : formatoEuro(totals.envio)}</strong></p>
        <p>IVA (21%): <strong>${formatoEuro(totals.iva)}</strong></p>
        <hr>
        <p class="cart-summary-total">Total: <strong>${formatoEuro(totals.total)}</strong></p>
      </div>
    `;
  }

  // Eventos delegados
  father.querySelector('#cart-items').addEventListener('click', (e) => {
    const li = e.target.closest('.cart-item');
    if (!li) return;
    const id = li.dataset.id;

    if (e.target.matches('[data-action="increase"]')) {
      updateQty(id, 1);
    }
    if (e.target.matches('[data-action="decrease"]')) {
      updateQty(id, -1);
    }
    if (e.target.matches('[data-action="remove"]')) {
      removeItem(id);
    }
  });

  function updateQty(id, delta) {
    cart = cart.map((item) => {
      if (String(item.id) === String(id)) {
        let newQty = item.qty + delta;
        return { ...item, qty: newQty > 0 ? newQty : 1 };
      }
      return item;
    });
    localStorage.setItem(carritoKey, JSON.stringify(cart)); // <- carrito por usuario
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter((item) => String(item.id) !== String(id));
    localStorage.setItem(carritoKey, JSON.stringify(cart)); // <- carrito por usuario
    renderCart();
  }

  father.querySelector('#seguir-comprando').onclick =
  father.querySelector('#go-galeria').onclick = () => {
    window.location.hash = 'galeria';
  };

  father.querySelector('#pagar-ahora').onclick = () => {
    const resumen = {
      items: cart,
      totals: calculateTotals(cart)
    };
    localStorage.setItem('resumenCompra', JSON.stringify(resumen));
    localStorage.removeItem(carritoKey); // ✅ Borra el carrito específico del usuario actual
    window.location.hash = 'resumen';
  };

  renderCart();
};

const renderResumen = (father) => {
  const resumen = JSON.parse(localStorage.getItem('resumenCompra'));
  if (!resumen || !resumen.items.length) {
    father.innerHTML = `
      <div class="cart-summary-box" style="text-align:center;padding:40px 0;">
        <span style="font-size:2.5rem;">🛒</span>
        <h2>No hay resumen de compra disponible.</h2>
      </div>`;
    return;
  }

  father.innerHTML = `
    <div class="cart-container resumen-container">
      <h2 class="resumen-title">Resumen de tu compra</h2>
      <ul class="resumen-list">
        ${resumen.items.map(item => `
          <li class="cart-item resumen-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="resumen-info">
              <strong>${item.name}</strong>
              <div class="resumen-desc">${item.desc || ''}</div>
              <div class="resumen-cantidad">Cantidad: <b>${item.qty}</b></div>
            </div>
            <div class="resumen-precio">
              <span class="resumen-unit">${formatoEuro(item.price)}</span>
              <span class="resumen-subtotal">Subtotal: ${formatoEuro(item.price * item.qty)}</span>
            </div>
          </li>
        `).join('')}
      </ul>
      <div class="cart-summary-box resumen-totales">
        <div class="resumen-row"><span>Subtotal:</span> <strong>${formatoEuro(resumen.totals.subtotal)}</strong></div>
        <div class="resumen-row"><span>Envío:</span> <strong>${resumen.totals.envio === 0 ? 'Gratis' : formatoEuro(resumen.totals.envio)}</strong></div>
        <div class="resumen-row"><span>IVA (21%):</span> <strong>${formatoEuro(resumen.totals.iva)}</strong></div>
        <hr>
        <div class="resumen-row resumen-total"><span>Total:</span> <strong>${formatoEuro(resumen.totals.total)}</strong></div>
      </div>
      <div class="resumen-volver" style="text-align:center;margin-top:32px;">
        <a href="#galeria" class="btn btn-outline-secondary" style="margin-right:16px;">Volver a la galería</a>
        <a href="#pago" class="btn btn-success" id="finalizar-compra">Finalizar compra</a>
      </div>
    </div>
  `;

  father.querySelector('#finalizar-compra').onclick = () => {
    window.location.hash = 'pago';
  };
};

const renderPago = (father) => {
  father.innerHTML = `
    <div class="cart-container resumen-container" style="max-width:500px;margin:40px auto;text-align:center;">
      <h2 class="resumen-title">💳 Pago</h2>
      <p style="font-size:1.1em;margin-bottom:32px;">Introduce tus datos para finalizar la compra.</p>
      <form id="form-pago" style="display:flex;flex-direction:column;gap:16px;align-items:center;">
        <input type="text" class="form-control" placeholder="Nombre completo" required style="max-width:350px;">
        <input type="email" class="form-control" placeholder="Correo electrónico" required style="max-width:350px;">
        <input type="text" class="form-control" placeholder="Número de tarjeta" required style="max-width:350px;">
        <input type="text" class="form-control" placeholder="Fecha de caducidad (MM/AA)" required style="max-width:350px;">
        <input type="text" class="form-control" placeholder="CVV" required style="max-width:350px;">
        <button type="submit" class="btn btn-success" style="margin-top:16px;">Pagar ahora</button>
      </form>
      <div style="margin-top:32px;">
        <a href="#resumen" class="btn btn-outline-secondary">Volver al resumen</a>
      </div>
    </div>
  `;

  const form = father.querySelector('#form-pago');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();

      const nombre = form.querySelector('input[placeholder="Nombre completo"]').value.trim();
      const email = form.querySelector('input[type="email"]').value.trim();
      const tarjeta = form.querySelector('input[placeholder="Número de tarjeta"]').value.replace(/\s+/g, '');
      const caducidad = form.querySelector('input[placeholder^="Fecha"]').value.trim();
      const cvv = form.querySelector('input[placeholder="CVV"]').value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const tarjetaRegex = /^\d{16}$/;
      const caducidadRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
      const cvvRegex = /^\d{3,4}$/;

      if (!nombre) return alert('Introduce tu nombre completo.');
      if (!emailRegex.test(email)) return alert('Introduce un correo electrónico válido.');
      if (!tarjetaRegex.test(tarjeta)) return alert('El número de tarjeta debe tener 16 dígitos.');
      if (!caducidadRegex.test(caducidad)) return alert('La fecha de caducidad debe tener formato MM/AA.');

      const [mes, anio] = caducidad.split('/');
      const fechaHoy = new Date();
      const fechaTarjeta = new Date(2000 + parseInt(anio, 10), parseInt(mes, 10) - 1);
      if (fechaTarjeta < new Date(fechaHoy.getFullYear(), fechaHoy.getMonth())) {
        return alert('La tarjeta está caducada.');
      }

      if (!cvvRegex.test(cvv)) return alert('El CVV debe tener 3 o 4 dígitos.');

      // Aquí iría la lógica real de pago (API, etc.)
      alert('Pago realizado con éxito. ¡Gracias por tu compra!');

      localStorage.removeItem('resumenCompra');
      window.location.hash = 'galeria';
    };
  }
};

export { renderCarroCompra, renderResumen, renderPago };