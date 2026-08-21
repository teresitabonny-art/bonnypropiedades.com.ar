// Bonny Servicios Inmobiliarios — carga dinámica de propiedades

async function cargarPropiedades() {
  const contenedores = document.querySelectorAll('[data-prop-grid]');
  if (!contenedores.length) return;

  let propiedades = [];
  try {
    const res = await fetch('/data/properties.json');
    const data = await res.json();
    propiedades = data.listado || [];
  } catch (e) {
    console.error('No se pudieron cargar las propiedades', e);
  }

  contenedores.forEach((grid) => {
    const soloDestacadas = grid.dataset.propGrid === 'destacadas';
    const lista = soloDestacadas ? propiedades.filter(p => p.destacada) : propiedades;
    render(grid, lista);

    // filtros, si existen en la página
    const filtros = document.querySelectorAll('.filter-btn');
    if (filtros.length && !soloDestacadas) {
      filtros.forEach(btn => {
        btn.addEventListener('click', () => {
          filtros.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const valor = btn.dataset.filter;
          const filtradas = valor === 'todas'
            ? propiedades
            : propiedades.filter(p => p.operacion === valor || p.tipo === valor);
          render(grid, filtradas);
        });
      });
    }
  });
}

function render(grid, lista) {
  if (!lista.length) {
    grid.innerHTML = `<div class="empty-state">Todavía no hay propiedades cargadas en esta categoría.</div>`;
    return;
  }
  grid.innerHTML = lista.map(tarjeta).join('');
}

function tarjeta(p) {
  const imagen = p.imagen
    ? `<img src="${p.imagen}" alt="${p.titulo}" loading="lazy">`
    : `SIN FOTO TODAVÍA`;
  return `
    <article class="prop-card">
      <div class="prop-media">
        <span class="prop-tag">${p.operacion}</span>
        ${imagen}
      </div>
      <div class="prop-body">
        <div class="prop-price">${p.precio}</div>
        <h3 class="prop-title">${p.titulo}</h3>
        <div class="prop-loc">${p.ubicacion}</div>
        <div class="prop-specs">
          <span>${p.tipo}</span>
          <span>${p.superficie}</span>
          <span>${p.ambientes}</span>
        </div>
      </div>
    </article>
  `;
}

document.addEventListener('DOMContentLoaded', cargarPropiedades);
