// scripts.js

// Универсальный загрузчик JSON
async function loadJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Ошибка загрузки ${url}: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Ошибка:", error);
    return [];
  }
}

// Рендер новостей
async function renderNews() {
  const container = document.getElementById("news-container");
  if (!container) return;

  const news = await loadJSON("data/news.json");
  if (news.length === 0) {
    container.innerHTML = "<p>Нет новостей</p>";
    return;
  }

  container.innerHTML = news.map(item => `
    <div class="card mb-3">
      <div class="card-body">
        <h5 class="card-title">${item.title}</h5>
        <p class="card-text">${item.content}</p>
        <small class="text-muted">${item.date}</small>
      </div>
    </div>
  `).join("");
}

// Рендер хронологии
async function renderTimeline() {
  const container = document.getElementById("timeline-container");
  if (!container) return;

  const timeline = await loadJSON("data/timeline.json");
  if (timeline.length === 0) {
    container.innerHTML = "<p>Нет событий</p>";
    return;
  }

  container.innerHTML = timeline.map(event => `
    <div class="timeline-item">
      <h6>${event.date} — ${event.type}</h6>
      <p>${event.description}</p>
    </div>
  `).join("");
}

// Рендер документов
async function renderDocuments() {
  const container = document.getElementById("docs-container");
  if (!container) return;

  const docs = await loadJSON("data/documents.json");
  if (docs.length === 0) {
    container.innerHTML = "<p>Документы не найдены</p>";
    return;
  }

  container.innerHTML = docs.map(doc => `
    <div class="doc-item">
      <h6>${doc.title}</h6>
      <p>Тип: ${doc.type}</p>
      <a href="${doc.link}" target="_blank">Открыть</a>
    </div>
  `).join("");
}

// Рендер досье
async function renderDossier() {
  const container = document.getElementById("dossier-container");
  if (!container) return;

  const people = await loadJSON("data/dossier.json");
  if (people.length === 0) {
    container.innerHTML = "<p>Досье пусто</p>";
    return;
  }

  container.innerHTML = people.map(person => {
    // Если есть только псевдоним — выводим его
    if (person.alias && !person.name && !person.photo) {
      return `
        <div class="card mb-3">
          <div class="card-body">
            <h5 class="card-title">Псевдоним: ${person.alias}</h5>
            <p>${person.role || ""}</p>
          </div>
        </div>
      `;
    }

    // Стандартное отображение
    return `
      <div class="card mb-3">
        ${person.photo ? `<img src="${person.photo}" class="card-img-top" alt="${person.name}">` : ""}
        <div class="card-body">
          <h5 class="card-title">${person.name}</h5>
          ${person.alias ? `<p><em>(${person.alias})</em></p>` : ""}
          <p>${person.role || ""}</p>
        </div>
      </div>
    `;
  }).join("");
}

// Рендер историй (пользовательских)
async function renderStories() {
  const container = document.getElementById("stories-container");
  if (!container) return;

  const stories = await loadJSON("data/stories.json");
  if (stories.length === 0) {
    container.innerHTML = "<p>Историй пока нет</p>";
    return;
  }

  container.innerHTML = stories.map(story => `
    <div class="story-item">
      <p>${story.text}</p>
      <small class="text-muted">Автор: ${story.author || "Аноним"}</small>
    </div>
  `).join("");
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  renderNews();
  renderTimeline();
  renderDocuments();
  renderDossier();
  renderStories();
});

async function loadDocs() {
  const response = await fetch("data/documents.json");
  const docs = await response.json();
  const container = document.getElementById("docsGrid");
  container.innerHTML = "";

  // Ограничиваем 10 документами
  docs.slice(0, 10).forEach(doc => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${doc.img || 'https://via.placeholder.com/600x360?text=Документ'}" 
             class="card-img-top" alt="${doc.title}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 mb-2">${doc.title}</h3>
          <p class="flex-grow-1 small text-muted">${doc.description}</p>
          <div class="mt-3 d-flex flex-wrap gap-2">
            <a href="${doc.actFile}" class="btn btn-sm btn-outline-primary" target="_blank">Скачать акт</a>
            <a href="${doc.claimFile}" class="btn btn-sm btn-outline-secondary" target="_blank">Скачать претензию</a>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Запуск после загрузки страницы
document.addEventListener("DOMContentLoaded", () => {
  loadDocs();
});
