const T = {
  es: {
    explore: 'Explorar', profile: 'Mi perfil', filters: 'Filtros', countries: 'Países',
    regions: 'Regiones', ingredients: 'Ingredientes', preparation: 'Preparación',
    save: 'Guardar', saved: 'Guardado', minutes: 'min', altBtn: 'ver alternativa',
    aiAltBtn: 'sustituto con IA', aiSection: 'Buscador de sustitutos con IA',
    aiPlaceholder: '¿Qué ingrediente no encontrás?', aiSearch: 'Buscar',
    generating: 'Buscando alternativas...', noFavs: 'Todavía no guardaste recetas favoritas.',
    favTitle: 'Mis favoritas', discoverTitle: 'Descubrí el mundo cocinando',
    discoverSub: 'Las recetas de las abuelas, de cada rincón del planeta.',
    generateTitle: 'Generar receta con IA', generateSub: '¿No encontrás tu región? La IA la crea.',
    genCountry: 'País o región', genDish: 'Tipo de plato (opcional)', genBtn: 'Generar receta ↗',
    filterWarn: 'Esta receta puede no cumplir todos tus filtros activos.',
    countries_label: 'Países', back: 'Volver',
  },
  en: {
    explore: 'Explore', profile: 'My profile', filters: 'Filters', countries: 'Countries',
    regions: 'Regions', ingredients: 'Ingredients', preparation: 'Preparation',
    save: 'Save', saved: 'Saved', minutes: 'min', altBtn: 'see alternative',
    aiAltBtn: 'AI substitute', aiSection: 'AI ingredient substitute finder',
    aiPlaceholder: 'Which ingredient can\'t you find?', aiSearch: 'Search',
    generating: 'Finding alternatives...', noFavs: 'You haven\'t saved any favorites yet.',
    favTitle: 'My favorites', discoverTitle: 'Discover the world through cooking',
    discoverSub: 'Grandma\'s recipes from every corner of the planet.',
    generateTitle: 'Generate recipe with AI', generateSub: 'Can\'t find your region? AI will create it.',
    genCountry: 'Country or region', genDish: 'Dish type (optional)', genBtn: 'Generate recipe ↗',
    filterWarn: 'This recipe may not match all your active filters.',
    countries_label: 'Countries', back: 'Back',
  }
};

const filterLabels = {
  es: { tacc: 'Sin TACC', veg: 'Vegetariano', sugar: 'Sin azúcar', vegan: 'Vegano', dairy: 'Sin lácteos' },
  en: { tacc: 'Gluten-free', veg: 'Vegetarian', sugar: 'Sugar-free', vegan: 'Vegan', dairy: 'Dairy-free' }
};

let lang = 'es';
let nav = 'explore';
let filters = new Set();
let activeCountry = null;
let activeRegion = null;
let favorites = JSON.parse(localStorage.getItem('gk_favorites') || '[]');
let activeTab = 'ingredients';
let altOpen = new Set();
let aiResultCache = '';
let genResultHTML = '';

function t(k) { return T[lang][k] || k; }
function fl(k) { return filterLabels[lang][k] || k; }

function saveFavorites() {
  localStorage.setItem('gk_favorites', JSON.stringify(favorites));
}

function setLang(l) {
  lang = l;
  document.getElementById('langES').className = 'lang-btn' + (l === 'es' ? ' active' : '');
  document.getElementById('langEN').className = 'lang-btn' + (l === 'en' ? ' active' : '');
  document.getElementById('lbl-explore').textContent = t('explore');
  document.getElementById('lbl-profile').textContent = t('profile');
  document.getElementById('lbl-filters').textContent = t('filters');
  document.getElementById('lbl-countries').textContent = t('countries_label');
  document.querySelectorAll('.chip').forEach(c => { c.textContent = fl(c.dataset.f); });
  render();
}

function setNav(n) {
  nav = n;
  document.getElementById('navExplore').className = 'nav-btn' + (n === 'explore' ? ' active' : '');
  document.getElementById('navProfile').className = 'nav-btn' + (n === 'profile' ? ' active' : '');
  document.getElementById('sidebar').style.display = n === 'explore' ? 'flex' : 'none';
  render();
}

function toggleChip(el, f) {
  filters.has(f) ? filters.delete(f) : filters.add(f);
  el.classList.toggle('on');
  render();
}

function selectCountry(c) {
  activeCountry = c; activeRegion = null; altOpen = new Set(); aiResultCache = '';
  renderSidebar(); render();
}

function selectRegion(r) {
  activeRegion = r; activeTab = 'ingredients'; altOpen = new Set(); aiResultCache = '';
  renderSidebar(); render();
}

function setTab(tab) { activeTab = tab; render(); }

function toggleAlt(i) {
  const k = `${activeCountry}_${activeRegion}_${i}`;
  altOpen.has(k) ? altOpen.delete(k) : altOpen.add(k);
  render();
}

function toggleFav() {
  const idx = favorites.findIndex(f => f.c === activeCountry && f.r === activeRegion);
  if (idx >= 0) favorites.splice(idx, 1);
  else favorites.push({ c: activeCountry, r: activeRegion });
  saveFavorites();
  render();
}

function goToFav(c, r) {
  nav = 'explore';
  document.getElementById('navExplore').className = 'nav-btn active';
  document.getElementById('navProfile').className = 'nav-btn';
  document.getElementById('sidebar').style.display = 'flex';
  activeCountry = c; activeRegion = r; activeTab = 'ingredients'; aiResultCache = '';
  renderSidebar(); render();
}

function render() {
  if (nav === 'profile') { renderProfile(); return; }
  if (!activeCountry) { renderMap(); return; }
  if (!activeRegion) { renderCountryView(); return; }
  renderRecipe();
}

function renderSidebar() {
  const list = document.getElementById('countryList');
  list.innerHTML = '';
  Object.entries(DB).forEach(([name, info]) => {
    const div = document.createElement('div');
    div.className = 'country-item' + (activeCountry === name ? ' active' : '');
    div.innerHTML = `<span class="flag">${info.flag}</span><span>${name}</span>`;
    div.onclick = () => selectCountry(name);
    list.appendChild(div);
    if (activeCountry === name) {
      Object.keys(info.regions).forEach(r => {
        const rd = document.createElement('div');
        rd.className = 'region-item' + (activeRegion === r ? ' active' : '');
        rd.textContent = r;
        rd.onclick = e => { e.stopPropagation(); selectRegion(r); };
        list.appendChild(rd);
      });
    }
  });
}

function renderMap() {
  const cards = Object.entries(DB).map(([name, info]) => `
    <div class="country-card" onclick="selectCountry('${name}')">
      <div class="cflag">${info.flag}</div>
      <div class="cname">${name}</div>
      <div class="ccount">${Object.keys(info.regions).length} ${lang === 'es' ? 'regiones' : 'regions'}</div>
    </div>`).join('');

  document.getElementById('mainContent').innerHTML = `
    <p class="page-title">${t('discoverTitle')}</p>
    <p class="page-sub">${t('discoverSub')}</p>
    <div class="cards-grid">${cards}</div>
    <div class="gen-section">
      <div class="gen-title"><i class="ti ti-sparkles"></i> ${t('generateTitle')}</div>
      <p class="gen-sub">${t('generateSub')}</p>
      <div class="gen-row">
        <input id="genCountry" placeholder="${t('genCountry')}">
        <input id="genDish" placeholder="${t('genDish')}">
        <button class="primary-btn" onclick="generateRecipe()">${t('genBtn')}</button>
      </div>
      <div id="genResult">${genResultHTML}</div>
    </div>`;
}

function renderCountryView() {
  const info = DB[activeCountry];
  const cards = Object.keys(info.regions).map(r => {
    const rec = info.regions[r];
    return `<div class="country-card" onclick="selectRegion('${r}')">
      <div class="cflag">${rec.emoji}</div>
      <div class="cname">${lang === 'es' ? rec.name : rec.nameEN}</div>
      <div class="ccount">${r}</div>
    </div>`;
  }).join('');

  document.getElementById('mainContent').innerHTML = `
    <div class="breadcrumb">
      <button class="bc-btn" onclick="selectCountry(null)"><i class="ti ti-world"></i> ${t('countries_label')}</button>
      <i class="ti ti-chevron-right"></i>
      <span>${info.flag} ${activeCountry}</span>
    </div>
    <div class="cards-grid">${cards}</div>`;
}

function renderRecipe() {
  const rec = DB[activeCountry].regions[activeRegion];
  const mismatch = filters.size > 0 && [...filters].some(f => !rec.tags.includes(f));
  const isFav = favorites.some(f => f.c === activeCountry && f.r === activeRegion);
  const rname = lang === 'es' ? rec.name : rec.nameEN;

  const dtags = rec.tags.map(tg => {
    const cls = { tacc: 'dtag-tacc', veg: 'dtag-veg', sugar: 'dtag-sugar', vegan: 'dtag-veg', dairy: 'dtag-sugar' }[tg] || 'dtag-tacc';
    return `<span class="dtag ${cls}">${fl(tg)}</span>`;
  }).join('');

  const ingHtml = rec.ingredients.map((ing, i) => {
    const nm = ing.name[lang];
    const isOpen = altOpen.has(`${activeCountry}_${activeRegion}_${i}`);
    return `<div class="ing-row">
      <span class="ing-amt">${ing.amt}</span>
      <div style="flex:1;">
        <span class="ing-name">${nm}</span>
        ${ing.alt ? `<br>
          <button class="alt-btn" onclick="toggleAlt(${i})">${t('altBtn')}</button>
          <button class="ai-alt-btn" onclick="prefillAI('${nm.replace(/'/g, "\\'")}')"><i class="ti ti-sparkles" style="font-size:11px;"></i> ${t('aiAltBtn')}</button>
          ${isOpen ? `<div class="alt-box">${ing.alt[lang]}</div>` : ''}
        ` : ''}
      </div>
    </div>`;
  }).join('');

  const stepsHtml = rec.steps[lang].map((s, i) => `
    <div class="step-row"><div class="step-num">${i + 1}</div><div>${s}</div></div>`).join('');

  document.getElementById('mainContent').innerHTML = `
    <div class="recipe-view">
      ${mismatch ? `<div class="filter-warning"><i class="ti ti-alert-triangle"></i> ${t('filterWarn')}</div>` : ''}
      <div class="breadcrumb">
        <button class="bc-btn" onclick="selectCountry(null)"><i class="ti ti-world"></i> ${t('countries_label')}</button>
        <i class="ti ti-chevron-right"></i>
        <button class="bc-btn" onclick="selectRegion(null)">${DB[activeCountry].flag} ${activeCountry}</button>
        <i class="ti ti-chevron-right"></i>
        <span>${activeRegion}</span>
      </div>
      <div class="recipe-hero">
        <div class="recipe-emoji">${rec.emoji}</div>
        <div class="recipe-meta">
          <h2>${rname}</h2>
          <div class="recipe-origin"><i class="ti ti-map-pin"></i> ${rec.origin}</div>
          <div class="recipe-stats">
            <span class="stat"><i class="ti ti-clock"></i> ${rec.time} ${t('minutes')}</span>
            <span class="stat"><i class="ti ti-flame"></i> ${rec.diff[lang]}</span>
          </div>
          <div class="diet-tags">${dtags}</div>
        </div>
        <button class="fav-btn ${isFav ? 'saved' : ''}" onclick="toggleFav()">
          <i class="ti ti-heart"></i> ${isFav ? t('saved') : t('save')}
        </button>
      </div>
      <div class="story">${rec.story[lang]}</div>
      <div class="tabs-row">
        <button class="tab ${activeTab === 'ingredients' ? 'active' : ''}" onclick="setTab('ingredients')">${t('ingredients')}</button>
        <button class="tab ${activeTab === 'steps' ? 'active' : ''}" onclick="setTab('steps')">${t('preparation')}</button>
      </div>
      <div id="tab-content">
        ${activeTab === 'ingredients' ? ingHtml : stepsHtml}
      </div>
      <div class="ai-section">
        <div class="ai-header"><i class="ti ti-sparkles"></i> ${t('aiSection')}</div>
        <div class="ai-row">
          <input id="aiIngInput" placeholder="${t('aiPlaceholder')}" onkeydown="if(event.key==='Enter')searchAISub()">
          <button onclick="searchAISub()">${t('aiSearch')}</button>
        </div>
        <div id="aiResultBox">${aiResultCache ? `<div class="ai-result">${aiResultCache}</div>` : ''}</div>
      </div>
    </div>`;
}

function renderProfile() {
  const favCards = favorites.map(f => {
    const rec = DB[f.c]?.regions[f.r];
    if (!rec) return '';
    return `<div class="fav-card" onclick="goToFav('${f.c}','${f.r}')">
      <div class="fe">${rec.emoji}</div>
      <div class="fn">${lang === 'es' ? rec.name : rec.nameEN}</div>
      <div class="fo">${f.r}, ${f.c}</div>
    </div>`;
  }).join('');

  document.getElementById('mainContent').innerHTML = `
    <div class="profile-view">
      <div class="profile-header">
        <div class="avatar"><i class="ti ti-chef-hat"></i></div>
        <div>
          <div class="profile-name">${lang === 'es' ? 'Mi cocina del mundo' : 'My world kitchen'}</div>
          <div class="profile-sub">${favorites.length} ${lang === 'es' ? 'recetas guardadas' : 'saved recipes'}</div>
        </div>
      </div>
      <div class="section-title">${t('favTitle')}</div>
      ${favorites.length === 0
        ? `<div class="empty-state"><i class="ti ti-heart"></i><p>${t('noFavs')}</p></div>`
        : `<div class="favs-grid">${favCards}</div>`}
    </div>`;
}

async function callAPI(prompt, maxTokens = 500) {
  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, max_tokens: maxTokens })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data.text;
}

function prefillAI(ingredient) {
  activeTab = 'ingredients';
  aiResultCache = '';
  render();
  setTimeout(() => {
    const input = document.getElementById('aiIngInput');
    if (input) { input.value = ingredient; searchAISub(); }
  }, 80);
}

async function searchAISub() {
  const ing = document.getElementById('aiIngInput')?.value?.trim();
  if (!ing) return;
  const box = document.getElementById('aiResultBox');
  box.innerHTML = `<div class="ai-loading"><div class="dots"><span>•</span><span>•</span><span>•</span></div> ${t('generating')}</div>`;

  const rec = DB[activeCountry]?.regions[activeRegion];
  const context = rec ? (lang === 'es' ? rec.name : rec.nameEN) : '';
  const prompt = lang === 'es'
    ? `Soy cocinero amateur preparando "${context}". No encuentro "${ing}" en mi ciudad (Argentina). Dame 2–3 sustitutos concretos con una explicación breve y práctica de cómo usarlos. Respondé solo en español, sin títulos ni listas con asteriscos.`
    : `I'm an amateur cook making "${context}". I can't find "${ing}" locally. Give me 2–3 concrete substitutes with a brief, practical explanation of how to use them. Reply only in English, no markdown.`;

  try {
    const text = await callAPI(prompt, 350);
    aiResultCache = text.replace(/\n/g, '<br>');
    box.innerHTML = `<div class="ai-result">${aiResultCache}</div>`;
  } catch {
    box.innerHTML = `<div class="ai-result">${lang === 'es' ? 'No se pudo conectar con la IA. Revisá tu conexión.' : 'Could not connect to AI. Check your connection.'}</div>`;
  }
}

async function generateRecipe() {
  const country = document.getElementById('genCountry')?.value?.trim();
  const dish = document.getElementById('genDish')?.value?.trim();
  if (!country) return;
  const box = document.getElementById('genResult');
  box.innerHTML = `<div class="ai-loading" style="margin-top:14px;"><div class="dots"><span>•</span><span>•</span><span>•</span></div> ${t('generating')}</div>`;

  const prompt = lang === 'es'
    ? `Sos una abuela experta en cocina tradicional de ${country}. ${dish ? `El plato es: ${dish}.` : 'Elegí el plato regional más representativo y auténtico.'} Dame una receta tradicional con: nombre del plato, historia breve de 2 oraciones sobre su origen cultural, lista de ingredientes con cantidades, y pasos de preparación numerados. Sin markdown, formato limpio, en español.`
    : `You are a grandmother expert in traditional cooking from ${country}. ${dish ? `The dish is: ${dish}.` : 'Choose the most representative and authentic regional dish.'} Give me a traditional recipe with: dish name, brief 2-sentence history of its cultural origin, ingredient list with amounts, and numbered preparation steps. No markdown, clean format, in English.`;

  try {
    const text = await callAPI(prompt, 700);
    genResultHTML = `<div class="ai-result" style="margin-top:14px;">${text.replace(/\n/g, '<br>')}</div>`;
    box.innerHTML = genResultHTML;
  } catch {
    box.innerHTML = `<div class="ai-result" style="margin-top:14px;">${lang === 'es' ? 'No se pudo generar la receta. Revisá tu conexión.' : 'Could not generate recipe. Check your connection.'}</div>`;
  }
}

renderSidebar();
render();
