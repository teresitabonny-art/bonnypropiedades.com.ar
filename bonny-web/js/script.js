// Bonny Servicios Inmobiliarios — carga dinámica de propiedades

async function cargarPropiedades() {
  const contenedores = document.querySelectorAll('[data-prop-grid]');
  if (!contenedores.length) return;

  let propiedades = [];
  try {
    const res = await fetch('/data/properties.json');
    const data = await res.json();
    propiedades = data.listado || [];
    propiedades.forEach(p => { TODAS[p.id] = p; });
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
  const nFotos = (p.fotos && p.fotos.length > 1) ? `<span class="prop-count">${p.fotos.length} fotos</span>` : '';
  return `
    <article class="prop-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.titulo}">
      <div class="prop-media">
        <span class="prop-tag">${p.operacion}</span>
        ${nFotos}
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

/* ---------- Ventana de detalle con fotos ---------- */
const TODAS = {};
let fotoActual = 0, fotosActuales = [];

function abrirDetalle(id) {
  const p = TODAS[id];
  if (!p) return;
  fotosActuales = (p.fotos && p.fotos.length) ? p.fotos : (p.imagen ? [p.imagen] : []);
  fotoActual = 0;
  const msg = encodeURIComponent(`Hola Teresita, quiero consultar por: ${p.titulo} (${p.precio}), ref. ${p.id}.`);
  const wa = `https://api.whatsapp.com/send?phone=5492227562232&text=${msg}`;
  let modal = document.getElementById('prop-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'prop-modal';
    modal.className = 'prop-modal';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-cerrar]')) cerrarDetalle(); });
  }
  modal.innerHTML = `
    <div class="prop-modal-box" role="dialog" aria-modal="true">
      <button class="prop-modal-close" data-cerrar aria-label="Cerrar">×</button>
      <div class="gal">
        <div class="gal-main">
          <button class="gal-nav prev" aria-label="Foto anterior">‹</button>
          <img id="gal-img" alt="${p.titulo}">
          <button class="gal-nav next" aria-label="Foto siguiente">›</button>
          <span class="gal-counter" id="gal-counter"></span>
        </div>
        <div class="gal-thumbs" id="gal-thumbs">
          ${fotosActuales.map((f, i) => `<img src="${f}" data-i="${i}" alt="" loading="lazy">`).join('')}
        </div>
      </div>
      <div class="prop-modal-info">
        <span class="prop-tag static">${p.operacion}</span>
        <div class="prop-price">${p.precio}</div>
        <h2>${p.titulo}</h2>
        <div class="prop-loc">${p.ubicacion}</div>
        <div class="prop-specs"><span>${p.tipo}</span><span>${p.superficie}</span><span>${p.ambientes}</span></div>
        <p class="prop-desc">${p.descripcion || ''}</p>
        ${(p.caracteristicas && p.caracteristicas.length) ? `<ul class="prop-feats">${p.caracteristicas.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}
        <a class="btn-wa" href="${wa}" target="_blank" rel="noopener">Consultar por WhatsApp · 2227-562232</a>
        <a class="btn-call" href="tel:+5492227562232">Llamar</a>
      </div>
    </div>`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.prev').onclick = () => mostrarFoto(fotoActual - 1);
  modal.querySelector('.next').onclick = () => mostrarFoto(fotoActual + 1);
  modal.querySelectorAll('#gal-thumbs img').forEach(t => t.onclick = () => mostrarFoto(+t.dataset.i));
  mostrarFoto(0);
}

function mostrarFoto(i) {
  if (!fotosActuales.length) return;
  fotoActual = (i + fotosActuales.length) % fotosActuales.length;
  document.getElementById('gal-img').src = fotosActuales[fotoActual];
  document.getElementById('gal-counter').textContent = `${fotoActual + 1} / ${fotosActuales.length}`;
  document.querySelectorAll('#gal-thumbs img').forEach((t, k) => {
    t.classList.toggle('on', k === fotoActual);
    if (k === fotoActual) t.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
}

function cerrarDetalle() {
  const m = document.getElementById('prop-modal');
  if (m) m.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('.prop-card[data-id]');
  if (card) abrirDetalle(card.dataset.id);
});
document.addEventListener('keydown', (e) => {
  const open = document.querySelector('#prop-modal.open');
  if (open) {
    if (e.key === 'Escape') cerrarDetalle();
    if (e.key === 'ArrowLeft') mostrarFoto(fotoActual - 1);
    if (e.key === 'ArrowRight') mostrarFoto(fotoActual + 1);
  } else if (e.key === 'Enter') {
    const card = e.target.closest && e.target.closest('.prop-card[data-id]');
    if (card) abrirDetalle(card.dataset.id);
  }
});

document.addEventListener('DOMContentLoaded', cargarPropiedades);
