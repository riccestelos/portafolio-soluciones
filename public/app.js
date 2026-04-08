const form = document.getElementById('solution-form');
const solutionIdInput = document.getElementById('solution-id');
const nombreInput = document.getElementById('nombre');
const iconoInput = document.getElementById('icono');
const imagenInput = document.getElementById('imagen');
const categoriaInput = document.getElementById('categoria');
const descripcionCortaInput = document.getElementById('descripcion_corta');
const casoUsoInput = document.getElementById('caso_uso');
const beneficiosInput = document.getElementById('beneficios');
const cancelEditBtn = document.getElementById('cancel-edit');
const solutionsGrid = document.getElementById('solutions-grid');
const detailModal = document.getElementById('detail-modal');
const solutionDetail = document.getElementById('solution-detail');
const modalClose = document.getElementById('modal-close');
const modalX = document.getElementById('modal-x');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

const CONTACT = {
  whatsapp: '5215530050414',
  email: 'ricardo.cestelos@novasoftla.com'
};

let allSolutions = [];

async function loadSolutions() {
  const response = await fetch('/api/solutions');
  allSolutions = await response.json();
  populateCategories(allSolutions);
  applyFilters();
}

function parseBenefits(beneficios) {
  return (beneficios || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function renderMedia(solution, classNameFallback = 'solution-media-fallback') {
  if (solution.imagen) {
    return `<img src="${solution.imagen}" alt="${solution.nombre}" />`;
  }
  return `<div class="${classNameFallback}">${solution.icono}</div>`;
}

function buildWhatsAppLink(solutionName) {
  const text = `Hola Ricardo, me interesa la solución: ${solutionName}. Quiero más información.`;
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

function buildEmailLink(solutionName) {
  const subject = `Información sobre solución: ${solutionName}`;
  const body = `Hola Ricardo, me interesa conocer más sobre la solución ${solutionName}.`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function populateCategories(solutions) {
  const categories = [...new Set(solutions.map((solution) => solution.categoria).filter(Boolean))].sort();
  const currentValue = categoryFilter.value;

  categoryFilter.innerHTML = '<option value="">Todas las categorías</option>';

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  categoryFilter.value = categories.includes(currentValue) ? currentValue : '';
}

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = allSolutions.filter((solution) => {
    const matchesSearch = solution.nombre.toLowerCase().includes(searchTerm);
    const matchesCategory = !selectedCategory || solution.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderSolutions(filtered);
}

function renderSolutions(solutions) {
  solutionsGrid.innerHTML = '';

  if (!solutions.length) {
    solutionsGrid.innerHTML = '<div class="empty-state">No hay soluciones que coincidan con la búsqueda o el filtro.</div>';
    return;
  }

  solutions.forEach((solution) => {
    const benefits = parseBenefits(solution.beneficios).slice(0, 3);
    const chips = benefits.length
      ? `<div class="solution-benefits-preview">${benefits.map((item) => `<span class="benefit-chip">${item}</span>`).join('')}</div>`
      : '';

    const card = document.createElement('article');
    card.className = 'solution-card';
    card.innerHTML = `
      <div class="solution-media">
        ${renderMedia(solution)}
      </div>
      <div class="solution-content">
        <div class="solution-top">
          <span class="solution-category">${solution.categoria}</span>
        </div>
        <h3>${solution.nombre}</h3>
        <p>${solution.descripcion_corta}</p>
        ${chips}
        <div class="solution-actions">
          <button class="btn btn-primary" onclick="viewSolution(${solution.id})">Ver solución</button>
          <button class="btn btn-secondary" onclick="editSolution(${solution.id})">Editar</button>
          <button class="btn btn-danger" onclick="deleteSolution(${solution.id})">Eliminar</button>
        </div>
      </div>
    `;
    solutionsGrid.appendChild(card);
  });
}

async function viewSolution(id) {
  const response = await fetch(`/api/solutions/${id}`);
  const solution = await response.json();
  const benefits = parseBenefits(solution.beneficios);
  const benefitsHtml = benefits.length
    ? benefits.map((item) => `<span class="benefit-chip">${item}</span>`).join('')
    : '<span class="benefit-chip">Sin beneficios registrados</span>';

  solutionDetail.innerHTML = `
    <div class="detail-layout">
      <div class="detail-media">
        ${renderMedia(solution, 'detail-fallback')}
      </div>
      <div class="detail-copy">
        <span class="solution-category">${solution.categoria}</span>
        <h3>${solution.nombre}</h3>
        <p>${solution.descripcion_corta}</p>

        <div class="detail-block">
          <h4>Caso de uso</h4>
          <p>${solution.caso_uso}</p>
        </div>

        <div class="detail-block">
          <h4>Beneficios clave</h4>
          <div class="detail-benefits">${benefitsHtml}</div>
        </div>

        <div class="detail-cta">
          <strong>¿Te interesa esta solución?</strong>
          <p>Haz contacto directo para conocer implementación, alcance y siguientes pasos.</p>
          <div class="modal-actions">
            <a class="btn btn-primary" href="${buildWhatsAppLink(solution.nombre)}" target="_blank" rel="noopener noreferrer">Quiero esta solución por WhatsApp</a>
            <a class="btn btn-secondary" href="${buildEmailLink(solution.nombre)}">Solicitar detalles por correo</a>
            <button class="btn btn-secondary" onclick="editSolution(${solution.id}); closeModal();">Editar</button>
          </div>
        </div>
      </div>
    </div>
  `;

  detailModal.classList.remove('hidden');
}

function closeModal() {
  detailModal.classList.add('hidden');
}

async function editSolution(id) {
  const response = await fetch(`/api/solutions/${id}`);
  const solution = await response.json();

  solutionIdInput.value = solution.id;
  nombreInput.value = solution.nombre;
  iconoInput.value = solution.icono;
  imagenInput.value = solution.imagen || '';
  categoriaInput.value = solution.categoria;
  descripcionCortaInput.value = solution.descripcion_corta;
  casoUsoInput.value = solution.caso_uso;
  beneficiosInput.value = solution.beneficios;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteSolution(id) {
  if (!confirm('¿Seguro que deseas eliminar esta solución?')) {
    return;
  }

  await fetch(`/api/solutions/${id}`, { method: 'DELETE' });
  closeModal();
  await loadSolutions();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    nombre: nombreInput.value.trim(),
    icono: iconoInput.value.trim(),
    imagen: imagenInput.value.trim(),
    categoria: categoriaInput.value.trim(),
    descripcion_corta: descripcionCortaInput.value.trim(),
    caso_uso: casoUsoInput.value.trim(),
    beneficios: beneficiosInput.value.trim()
  };

  const id = solutionIdInput.value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/solutions/${id}` : '/api/solutions';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  form.reset();
  solutionIdInput.value = '';
  await loadSolutions();
});

cancelEditBtn.addEventListener('click', () => {
  form.reset();
  solutionIdInput.value = '';
});

searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
modalClose.addEventListener('click', closeModal);
modalX.addEventListener('click', closeModal);

loadSolutions();

window.viewSolution = viewSolution;
window.editSolution = editSolution;
window.deleteSolution = deleteSolution;
window.closeModal = closeModal;
