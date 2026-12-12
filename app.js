const vacantes = [
  {
    id: 1,
    cargo: "Desarrollador Web Junior",
    empresa: "Impulsa Digital",
    modalidad: "Híbrido",
    ubicacion: "Lima",
    resumen: "Apoyo en maquetación accesible y componentes frontend con HTML, CSS y JavaScript."
  },
  {
    id: 2,
    cargo: "Analista de Soporte y QA",
    empresa: "Servicios Andinos",
    modalidad: "Remoto",
    ubicacion: "Remoto",
    resumen: "Pruebas funcionales de interfaces web, registro de incidencias y documentación."
  },
  {
    id: 3,
    cargo: "Practicante de UX / UI",
    empresa: "Estudio Norte",
    modalidad: "Presencial",
    ubicacion: "San Isidro",
    resumen: "Participación en prototipado, validación de usabilidad y diseño de flujos claros."
  }
];

const postulaciones = [];

const navButtons = document.querySelectorAll(".nav-btn");
const views = document.querySelectorAll(".view");
const vacantesList = document.getElementById("vacantes-list");
const postulacionesList = document.getElementById("postulaciones-list");
const postulacionesCount = document.getElementById("postulaciones-count");
const searchInput = document.getElementById("search-input");
const modalitySelect = document.getElementById("modality-select");
const perfilForm = document.getElementById("perfil-form");
const perfilStatus = document.getElementById("perfil-status");
const contrastBtn = document.getElementById("btn-contrast");

function cambiarVista(targetId) {
  views.forEach((view) => {
    view.classList.toggle("is-active", view.id === targetId);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === targetId);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => cambiarVista(btn.dataset.view));
});

function postularAVacante(id) {
  const vacante = vacantes.find((item) => item.id === id);
  if (!vacante) return;

  const yaPostulado = postulaciones.some((item) => item.id === id);
  if (!yaPostulado) {
    postulaciones.push({
      ...vacante,
      estado: "Postulación enviada"
    });
  }

  renderVacantes();
  renderPostulaciones();
}

function renderVacantes() {
  const texto = searchInput.value.trim().toLowerCase();
  const modalidad = modalitySelect.value;

  const filtradas = vacantes.filter((item) => {
    const coincideTexto =
      item.cargo.toLowerCase().includes(texto) ||
      item.empresa.toLowerCase().includes(texto);
    const coincideModalidad = modalidad === "todas" || item.modalidad === modalidad;
    return coincideTexto && coincideModalidad;
  });

  if (filtradas.length === 0) {
    vacantesList.innerHTML = `<div class="card"><p class="muted">No se encontraron vacantes con ese filtro.</p></div>`;
    return;
  }

  vacantesList.innerHTML = filtradas
    .map((item) => {
      const yaPostulado = postulaciones.some((p) => p.id === item.id);
      return `
        <article class="card">
          <div>
            <div class="card__top">
              <div>
                <h3 class="card__title">${item.cargo}</h3>
                <p class="card__company">${item.empresa} · ${item.ubicacion}</p>
              </div>
              <span class="badge">${item.modalidad}</span>
            </div>
            <p class="muted" style="margin-top: 0.75rem;">${item.resumen}</p>
          </div>
          <button
            type="button"
            class="btn-primary"
            ${yaPostulado ? "disabled" : ""}
            onclick="postularAVacante(${item.id})"
          >
            ${yaPostulado ? "Postulado" : "Postularme"}
          </button>
        </article>
      `;
    })
    .join("");
}

function renderPostulaciones() {
  postulacionesCount.textContent = `${postulaciones.length} ${
    postulaciones.length === 1 ? "postulación" : "postulaciones"
  }`;

  if (postulaciones.length === 0) {
    postulacionesList.innerHTML = `<div class="card"><p class="muted">Aún no te has postulado a ninguna vacante.</p></div>`;
    return;
  }

  postulacionesList.innerHTML = postulaciones
    .map(
      (item) => `
      <article class="card">
        <div class="card__top">
          <div>
            <h3 class="card__title">${item.cargo}</h3>
            <p class="card__company">${item.empresa} · ${item.modalidad}</p>
          </div>
          <span class="badge badge--applied">${item.estado}</span>
        </div>
      </article>
    `
    )
    .join("");
}

perfilForm.addEventListener("submit", (event) => {
  event.preventDefault();
  perfilStatus.textContent = "Perfil guardado correctamente.";
  setTimeout(() => {
    perfilStatus.textContent = "";
  }, 2500);
});

contrastBtn.addEventListener("click", () => {
  const activo = document.body.classList.toggle("high-contrast");
  contrastBtn.setAttribute("aria-pressed", String(activo));
});

searchInput.addEventListener("input", renderVacantes);
modalitySelect.addEventListener("change", renderVacantes);

renderVacantes();
renderPostulaciones();
