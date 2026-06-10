export function renderAdminPanel(container) {
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  // Login admin: admin@admin.com | admin123
  if (!usuario || usuario.tipo_usuario !== 'admin') {
    container.innerHTML = '<h2>Acceso denegado. No tienes permisos de administrador.</h2>';
    return;
  }

  container.innerHTML = `
    <section class="admin-panel">
      <h2>Panel de Administrador</h2>
      <p>Bienvenido, ${usuario.nombre} ${usuario.apellido1}.</p>
      <div class="admin-actions">
        <button class="btn btn-secondary" id="validacionUsuarios">Validación Usuarios</button>
        <button class="btn btn-primary" id="verUsuarios">Ver Usuarios</button>
        <button class="btn btn-config" id="configurarInicio">Configuración Inicio</button>
        <button id="logoutBtn">
                Cerrar sesión
              </button>
      </div>
    </section>
    <section id="adminContent" style="margin-top:20px;"></section>
  `;

  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('usuario');
    window.location.hash = 'home';
  });

  // Comprobar si hay fotógrafos pendientes de validación
  fetch('http://localhost/L25_GestionGaleria/php/obtener_usuarios_no_validados.php')
    .then(res => res.json())
    .then(data => {
      console.log('Usuarios no validados:', data);

      if (!data.success || !data.usuarios) {
      console.warn('No se pudieron obtener usuarios o no hay lista');
      return;
      }

      const fotografosPendientes = data.usuarios.filter(u => u.tipo_usuario === 'fotografo');
      console.log('Fotógrafos pendientes:', fotografosPendientes); 

      if (fotografosPendientes.length > 0) {
      const aviso = document.createElement('div');
        aviso.className = 'aviso-pendientes';
        aviso.innerHTML = `
          <p style="color: red; font-weight: bold;">
            🔔 Hay ${fotografosPendientes.length} fotógrafo(s) pendientes de validación.
          </p>
        `;

        console.log(container.querySelector('.admin-panel'));
        container.querySelector('.admin-panel').appendChild(aviso);
      }
    })
    .catch(err => console.error('Error al comprobar fotógrafos pendientes:', err));

  // Validación Usuarios
 document.getElementById('validacionUsuarios').addEventListener('click', () => {
  actualizarAvisoFotografos(container);
  const adminContent = document.getElementById('adminContent');
  adminContent.innerHTML = '<p>Cargando usuarios por validar...</p>';

  fetch('http://localhost/L25_GestionGaleria/php/obtener_usuarios_no_validados.php')
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        adminContent.innerHTML = `<p>Error: ${data.message}</p>`;
        return;
      }

      if (data.usuarios.length === 0) {
        adminContent.innerHTML = '<p>No hay usuarios pendientes de validación.</p>';
        return;
      }

      let tabla = `
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
      `;

      data.usuarios.forEach(u => {
        tabla += `
          <tr>
            <td>${u.id_usuario}</td>
            <td>${u.nombre} ${u.apellido1}</td>
            <td>${u.email}</td>
            <td>${u.tipo_usuario}</td>
            <td>${u.estado_cuenta}</td>
            <td><button class="btn-validar" data-id="${u.id_usuario}">Validar ✅</button></td>
          </tr>
        `;
      });

      tabla += `</tbody></table>`;
      adminContent.innerHTML = tabla;

      document.querySelectorAll('.btn-validar').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (confirm('¿Deseas validar este usuario?')) {
            fetch('http://localhost/L25_GestionGaleria/php/validar_usuario.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id_usuario: id })
            })
            .then(res => res.json())
            .then(result => {
              alert(result.message);
              document.getElementById('validacionUsuarios').click(); // Recargar lista
            })
            .catch(err => alert('Error al validar: ' + err.message));
          }
        });
      });
    });
});

  // Actualizar avisos de validación
  function actualizarAvisoFotografos(container) {
  fetch('http://localhost/L25_GestionGaleria/php/obtener_usuarios_no_validados.php')
    .then(res => res.json())
    .then(data => {
      const panel = container.querySelector('.admin-panel');
      if (!panel) return;

      // Eliminar aviso anterior si existe
      const avisoAnterior = panel.querySelector('.aviso-pendientes');
      if (avisoAnterior) avisoAnterior.remove();

      if (!data.success || !Array.isArray(data.usuarios)) return;

      const fotografosPendientes = data.usuarios.filter(
        u => u.tipo_usuario.toLowerCase() === 'fotografo'
      );

      if (fotografosPendientes.length > 0) {
        const aviso = document.createElement('div');
        aviso.className = 'aviso-pendientes';
        aviso.innerHTML = `
          <p style="color: red; font-weight: bold;">
            🔔 Hay ${fotografosPendientes.length} fotógrafo(s) pendientes de validación.
          </p>
        `;
        panel.appendChild(aviso);
      }
    })
    .catch(err => console.error('Error al actualizar aviso:', err));
}

  // Ver usuarios
  document.getElementById('verUsuarios').addEventListener('click', () => {
    const adminContent = document.getElementById('adminContent');
    adminContent.innerHTML = '<p>Cargando lista de usuarios...</p>';

    fetch('http://localhost/L25_GestionGaleria/php/gestionar_usuarios.php')
      .then(response => response.json())
      .then(data => {
        if (!data.success) {
          adminContent.innerHTML = `<p>Error: ${data.message}</p>`;
          return;
        }

        if (data.usuarios.length === 0) {
          adminContent.innerHTML = '<p>No hay usuarios registrados.</p>';
          return;
        }

        // Tabla de usuarios registrados en la BBDD
        let tabla = `
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Email</th>
                  <th>Tipo Usuario</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
        `;

        data.usuarios.forEach(u => {
          tabla += `
            <tr>
              <td>${u.id_usuario}</td>
              <td>${u.nombre}</td>
              <td>${u.apellido1} ${u.apellido2}</td>
              <td>${u.email}</td>
              <td>${u.tipo_usuario}</td>
              <td>
                <button class="btn-edit" data-id="${u.id_usuario}">✏️</button>
                <button class="btn-delete" data-id="${u.id_usuario}">🗑️</button>
              </td>
            </tr>
          `;
        });

        tabla += `
              </tbody>
            </table>
          </div>
        `;

        adminContent.innerHTML = tabla;

      // Eliminar usuario
      document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
            fetch('http://localhost/L25_GestionGaleria/php/eliminar_usuario.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: id })
            })
          .then(response => response.text()) 
          .then(text => {
              console.log("Respuesta cruda:", text); 
          try {
            const result = JSON.parse(text);
          alert(result.message);
          document.getElementById('verUsuarios').click();
          } catch (e) {
              console.error("Error JSON:", e);
               alert("Error procesando respuesta del servidor");
          }
          })
          .catch(err => alert('Error eliminando usuario: ' + err.message));

          }
        });
      });

      // Editar tipo de usuario
      document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const nuevoTipo = prompt('Nuevo tipo de usuario (admin, user):');
          if (nuevoTipo) {
            fetch('http://localhost/L25_GestionGaleria/php/editar_usuario.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id_usuario: id, tipo_usuario: nuevoTipo })
            })
            .then(res => res.json())
            .then(result => {
              alert(result.message);
              document.getElementById('verUsuarios').click(); // Recargar lista
            })
            .catch(err => alert('Error editando usuario: ' + err.message));
          }
        });
      });
    })
    .catch(err => {
      adminContent.innerHTML = `<p>Error al cargar los usuarios: ${err.message}</p>`;
    });
});

  // Configuración de Inicio
  document.getElementById('configurarInicio').addEventListener('click', () => {
  const adminContent = document.getElementById('adminContent');

  fetch('http://localhost/L25_GestionGaleria/php/obtener_imagenes_fotografos.php')
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        adminContent.innerHTML = `<p>Error: ${data.message}</p>`;
        return;
      }

      const imagenes = data.imagenes;
      if (imagenes.length === 0) {
        adminContent.innerHTML = '<p>No hay imágenes subidas por fotógrafos.</p>';
        return;
      }

      // Crear tabla con fotógrafos y enlaces
      let tableHTML = `
        <h3>Seleccione hasta 3 imágenes para mostrar en Inicio</h3>
        <table class="admin-config-table">
          <thead>
            <tr>
              <th>Fotógrafo</th>
              <th>Imagen (URL)</th>
              <th>Vista Previa</th>
            </tr>
          </thead>
        <tbody>
      `;

      const agrupadasPorAutor = {};

imagenes.forEach(img => {
  if (!agrupadasPorAutor[img.autor]) {
    agrupadasPorAutor[img.autor] = [];
  }
  agrupadasPorAutor[img.autor].push(img);
});

Object.keys(agrupadasPorAutor).forEach(autor => {
  tableHTML += `
    <tr class="grupo-autor">
      <td colspan="3"><strong>${autor}</strong></td>
    </tr>
  `;

  // Imágenes ordenador por autor
  agrupadasPorAutor[autor].forEach(img => {
    tableHTML += `
      <tr>
        <td></td>
        <td><a href="${img.ruta}" target="_blank">${img.ruta}</a></td>
        <td><button class="btnPreview" data-src="${img.ruta}" data-autor="${img.autor}">Ver</button></td>
      </tr>
    `;
  });
});


      tableHTML += `
              </tbody>
            </table>
            <h4>Imágenes Seleccionadas (máximo 3):</h4>
            <div id="seleccionadasContainer"></div>
            <button id="guardarSeleccion" class="btn btn-primary">Guardar Selección</button>

            <div id="modalPreview">
              <div>
                <img id="modalImg" src="" alt="Preview">
                <p id="modalAutor"></p>
                <button id="btnToggleSelect">Seleccionar</button>
                <button id="btnCerrarModal">Cerrar</button>
              </div>
          </div>
      `;

      adminContent.innerHTML = tableHTML;

      const modal = document.getElementById('modalPreview');
      const modalImg = document.getElementById('modalImg');
      const modalAutor = document.getElementById('modalAutor');
      const btnToggleSelect = document.getElementById('btnToggleSelect');
      const btnCerrarModal = document.getElementById('btnCerrarModal');
      const seleccionadasContainer = document.getElementById('seleccionadasContainer');
      const guardarSeleccionBtn = document.getElementById('guardarSeleccion');

      let seleccionadas = new Set();
      let imgActual = null;

      // Función para actualizar vista de imágenes seleccionadas
      function actualizarSeleccionadas() {
        seleccionadasContainer.innerHTML = '';
        seleccionadas.forEach(item => {
          const data = JSON.parse(item);
          const div = document.createElement('div');
          div.style.cursor = 'pointer';

          div.innerHTML = `
              <img class="img-seleccionada" src="${data.ruta}" alt="Seleccionada">
              <span class="cerrar">&times;</span>
              <p class="autor-img">${data.autor}</p>
            `;

          // Al hacer click en la cruz se elimina de la selección
          div.querySelector('span').addEventListener('click', (e) => {
            e.stopPropagation();
            seleccionadas.delete(item);
            actualizarSeleccionadas();
          });

          // Al click en la imagen en la selección, abre modal para ver y deseleccionar si quiere
          div.addEventListener('click', () => {
            abrirModal(data.ruta, data.autor);
          });

          seleccionadasContainer.appendChild(div);
        });
      }

      // Abrir modal con imagen y autor
      function abrirModal(src, autor) {
        imgActual = JSON.stringify({ ruta: src, autor });
        modalImg.src = src;
        modalAutor.textContent = `Crédito: ${autor}`;

        // Cambiar texto botón según si está seleccionada o no
        if (seleccionadas.has(imgActual)) {
          btnToggleSelect.textContent = 'No seleccionar';
        } else {
          btnToggleSelect.textContent = 'Seleccionar';
        }

        modal.style.display = 'flex';
      }

      // Botón para cerrar modal
      btnCerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
      });

      // Botón para seleccionar/no seleccionar imagen en modal
      btnToggleSelect.addEventListener('click', () => {
        if (!imgActual) return;
        if (seleccionadas.has(imgActual)) {
          seleccionadas.delete(imgActual);
          btnToggleSelect.textContent = 'Seleccionar';
        } else {
          if (seleccionadas.size >= 3) {
            alert('Solo puedes seleccionar hasta 3 imágenes.');
            return;
          }
          seleccionadas.add(imgActual);
          btnToggleSelect.textContent = 'No seleccionar';
        }
        actualizarSeleccionadas();
      });

      // Al hacer click en los botones de vista previa de cada fila
      document.querySelectorAll('.btnPreview').forEach(btn => {
        btn.addEventListener('click', () => {
          abrirModal(btn.getAttribute('data-src'), btn.getAttribute('data-autor'));
        });
      });

      // Guardar selección (aquí guardamos en localStorage como ejemplo)
      guardarSeleccionBtn.addEventListener('click', () => {
  if (seleccionadas.size === 0) {
    alert('Debes seleccionar al menos una imagen.');
    return;
  }
  const seleccion = Array.from(seleccionadas).map(str => JSON.parse(str));
  
  // Guardar en localStorage (opcional)
  localStorage.setItem('carruselSeleccion', JSON.stringify(seleccion));

  // Enviar selección al backend para guardar en carrusel.json
  fetch('http://localhost/L25_GestionGaleria/php/guardar_carrusel.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(seleccion)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert('Selección guardada correctamente en el servidor y localmente.');
    } else {
      alert('Error guardando la selección: ' + data.message);
    }
  })
  .catch(err => alert('Error guardando la selección: ' + err.message));
});

      // Cargar selección guardada (opcional, si quieres que al abrir se muestren)
      const seleccionGuardada = localStorage.getItem('carruselSeleccion');
      if (seleccionGuardada) {
        JSON.parse(seleccionGuardada).forEach(item => {
          seleccionadas.add(JSON.stringify(item));
        });
        actualizarSeleccionadas();
      }
    });
}); 

}