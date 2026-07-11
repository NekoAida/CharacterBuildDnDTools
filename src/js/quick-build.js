/**
 * Quick Build — Logic Controller
 * Handles screen navigation, data rendering, and character auto-generation.
 */

// ---- State ----
const state = {
    selectedClass: null,
    selectedSpecies: null,
    selectedBackground: null,
    characterName: "",
    currentDetailType: null,
    currentDetailKey: null,
};

// ---- Screen Management ----
function showScreen(screenId) {
    document.querySelectorAll('.qb-screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        window.scrollTo(0, 0);
    }
}

// ---- Render Main Screen (Screen 1) ----
function renderMainScreen() {
    const data = window.qbData;
    if (!data) return;

    // Update selection cards with chosen values
    updateSelectionCard('class-card', state.selectedClass, data.classes);
    updateSelectionCard('species-card', state.selectedSpecies, data.species);
    updateSelectionCard('bg-card', state.selectedBackground, data.backgrounds);
    updateCreateButton();

    // Render suggested names
    renderSuggestedNames();
}

function updateSelectionCard(cardId, selectedKey, dataMap) {
    const card = document.getElementById(cardId);
    if (!card) return;

    const chosenEl = card.querySelector('.qb-select-card-chosen');
    const dotsEl = card.querySelector('.qb-dots');

    if (selectedKey && dataMap[selectedKey]) {
        card.classList.add('selected');
        if (chosenEl) chosenEl.textContent = `✓ ${dataMap[selectedKey].name}`;
        if (dotsEl) dotsEl.style.display = 'none';
    } else {
        card.classList.remove('selected');
        if (chosenEl) chosenEl.textContent = '';
        if (dotsEl) dotsEl.style.display = 'flex';
    }
}

function updateCreateButton() {
    const btn = document.getElementById('create-char-btn');
    if (!btn) return;
    btn.disabled = !(state.selectedClass && state.selectedSpecies && state.selectedBackground);
}

function renderSuggestedNames() {
    const container = document.getElementById('suggested-names');
    if (!container) return;
    const data = window.qbData;
    if (!data) return;

    // Shuffle and pick 4
    const shuffled = [...data.suggestedNames].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 4);

    container.innerHTML = `
        <button class="qb-name-pill dice-btn" onclick="renderSuggestedNames()">🎲</button>
        ${picked.map(n => `<button class="qb-name-pill" onclick="pickName('${n}')">${n}</button>`).join('')}
    `;
}

window.pickName = function (name) {
    document.getElementById('char-name-input').value = name;
    state.characterName = name;
};

// ---- Render Selection List (Screen 2) ----
function openSelectionList(type) {
    const data = window.qbData;
    if (!data) return;

    const screen = document.getElementById('screen-list');
    const titleEl = document.getElementById('list-title');
    const labelEl = document.getElementById('list-label');
    const gridEl = document.getElementById('list-grid');

    let items, label, title;

    if (type === 'class') {
        items = data.classes;
        label = 'CHOOSE A CLASS';
        title = 'Claim your Role.';
    } else if (type === 'species') {
        items = data.species;
        label = 'CHOOSE A SPECIES';
        title = "What's your lineage?";
    } else if (type === 'background') {
        items = data.backgrounds;
        label = 'CHOOSE A BACKGROUND';
        title = 'Where did you begin?';
    }

    labelEl.textContent = label;
    titleEl.textContent = title;

    // Render cards
    gridEl.innerHTML = '';
    for (const key in items) {
        const item = items[key];
        const isSelected = (type === 'class' && state.selectedClass === key) ||
            (type === 'species' && state.selectedSpecies === key) ||
            (type === 'background' && state.selectedBackground === key);

        const card = document.createElement('div');
        card.className = `qb-card ${isSelected ? 'selected-card' : ''}`;

        let tagsHtml = '';
        if (item.tags) {
            tagsHtml = `<div class="qb-card-tags">${item.tags.map(t => `<span class="qb-card-tag">${t}</span>`).join('')}</div>`;
        }

        let featHtml = '';
        if (item.feat) {
            featHtml = `<div class="qb-card-feat"><strong>FEAT:</strong> ${item.feat}</div>`;
        }

        let sourceHtml = '';
        if (item.source) {
            sourceHtml = `<div class="qb-card-source">${item.source}</div>`;
        }

        const imgSrc = item.image || '/images/quickbuild/hero-bg.png';

        card.innerHTML = `
            <div style="position: relative;">
                <img src="${imgSrc}" alt="${item.name}" class="qb-card-image" onerror="this.style.background='linear-gradient(135deg,#2a2a30,#1a1a1e)'; this.style.height='200px';">
                <div class="qb-card-icon">${item.icon || '📋'}</div>
                <div class="qb-card-name">${item.name}</div>
            </div>
            <div class="qb-card-body">
                ${tagsHtml}
                <div class="qb-card-desc">${item.description}</div>
                ${featHtml}
                ${sourceHtml}
                <div class="qb-card-actions">
                    ${type === 'class' ? `<button class="qb-btn-outline" onclick="openDetail('${type}', '${key}')">LEARN MORE</button>` :
                (item.detailsPage ? `<a href="${item.detailsPage}" class="qb-btn-outline" target="_blank">DETAILS ↗</a>` : '')}
                    <button class="qb-btn-select ${isSelected ? 'active-select' : ''}" onclick="selectItem('${type}', '${key}')">${isSelected ? '✓ SELECTED' : 'SELECT'}</button>
                </div>
            </div>
        `;

        gridEl.appendChild(card);
    }

    showScreen('screen-list');
    state.currentDetailType = type;
}

// ---- Select Item ----
window.selectItem = function (type, key) {
    if (type === 'class') state.selectedClass = key;
    else if (type === 'species') state.selectedSpecies = key;
    else if (type === 'background') state.selectedBackground = key;

    renderMainScreen();
    showScreen('screen-main');
};

// ---- Open Detail Screen (Learn More) ----
window.openDetail = function (type, key) {
    const data = window.qbData;
    if (!data) return;

    let item;
    if (type === 'class') item = data.classes[key];
    else if (type === 'species') item = data.species[key];
    else if (type === 'background') item = data.backgrounds[key];
    if (!item) return;

    const screen = document.getElementById('screen-detail');
    const heroEl = document.getElementById('detail-hero');
    const bodyEl = document.getElementById('detail-body');

    heroEl.style.backgroundImage = `url('${item.image || '/images/quickbuild/hero-bg.png'}')`;

    heroEl.querySelector('.qb-detail-source').textContent = "PLAYER'S HANDBOOK";
    heroEl.querySelector('.qb-detail-name').textContent = item.name;
    heroEl.querySelector('.qb-detail-tagline').textContent = item.tagline || '';

    // Tags
    const tagsEl = heroEl.querySelector('.qb-detail-tags');
    if (tagsEl && item.tags) {
        tagsEl.innerHTML = item.tags.map(t => `<span class="qb-card-tag">${t}</span>`).join('');
    }

    // Build body
    let bodyHtml = '';

    if (item.highlights || item.startingFeatures) {
        bodyHtml += `<div class="qb-detail-columns">`;
        if (item.highlights) {
            bodyHtml += `<div class="qb-detail-col">
                <h3>CLASS HIGHLIGHTS</h3>
                <h2>How it feels to play</h2>
                <ul>${item.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
            </div>`;
        }
        if (item.startingFeatures) {
            bodyHtml += `<div class="qb-detail-col">
                <h3>STARTING CLASS FEATURES</h3>
                <h2>What are their abilities?</h2>
                <ul>${item.startingFeatures.map(f => `<li><a href="#">${f.name}</a>: ${f.description}</li>`).join('')}</ul>
            </div>`;
        }
        bodyHtml += `</div>`;
    }

    if (item.iconicGear) {
        bodyHtml += `<div class="qb-detail-gear">
            <h3>ICONIC GEAR</h3>
            <h2>What equipment do they carry?</h2>
            <ul>${item.iconicGear.map(g => `<li>${g}</li>`).join('')}</ul>
        </div>`;
    }

    if (item.rulesPage) {
        bodyHtml += `<a href="${item.rulesPage}" class="qb-detail-rules-link" target="_blank">VISIT CLASS RULES PAGE ↗</a>`;
    }

    if (item.subclasses && item.subclasses.length > 0) {
        bodyHtml += `<div class="qb-detail-subclasses">
            <h3>${item.name.toUpperCase()} PATHS</h3>
            <h2>What type of ${item.name} will you be?</h2>
            <p>At later levels you'll choose a Path.</p>
            <div class="qb-subclass-cards">
                ${item.subclasses.map(sc => `
                    <div class="qb-subclass-card">
                        <div class="qb-subclass-label">PATH OF THE</div>
                        <div class="qb-subclass-name">${sc.name}</div>
                        <div class="qb-subclass-desc">${sc.tagline}</div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }

    bodyEl.innerHTML = bodyHtml;
    state.currentDetailType = type;
    state.currentDetailKey = key;

    // Update select button on detail page
    const selectBtn = document.getElementById('detail-select-btn');
    if (selectBtn) {
        selectBtn.onclick = () => {
            selectItem(type, key);
        };
    }

    showScreen('screen-detail');
};

// ---- Create Character (Auto-generate) ----
window.createCharacter = function () {
    const data = window.qbData;
    if (!data) return;

    const cls = data.classes[state.selectedClass];
    const species = data.species[state.selectedSpecies];
    const bg = data.backgrounds[state.selectedBackground];

    if (!cls || !species || !bg) return;

    const name = document.getElementById('char-name-input').value || "Adventurer";

    // Build auto stats
    const stats = { ...cls.quickStats };
    if (bg.abilityScores) {
        for (const stat in bg.abilityScores) {
            if (stats[stat] !== undefined) {
                stats[stat] += bg.abilityScores[stat];
            }
        }
    }

    // Build character data for URL params
    const charData = {
        name: name,
        class: state.selectedClass,
        species: state.selectedSpecies,
        background: state.selectedBackground,
        level: 1,
        stats: stats,
        quickBuild: true
    };

    // Store in sessionStorage and redirect to character builder
    sessionStorage.setItem('quickBuildCharacter', JSON.stringify(charData));
    window.location.href = 'character-builder.html?quickbuild=true';
};

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    renderMainScreen();
    showScreen('screen-main');

    // Wire up selection card clicks
    document.getElementById('class-card')?.addEventListener('click', () => openSelectionList('class'));
    document.getElementById('species-card')?.addEventListener('click', () => openSelectionList('species'));
    document.getElementById('bg-card')?.addEventListener('click', () => openSelectionList('background'));

    // Back buttons
    document.getElementById('list-back-btn')?.addEventListener('click', () => {
        renderMainScreen();
        showScreen('screen-main');
    });
    document.getElementById('detail-back-btn')?.addEventListener('click', () => {
        if (state.currentDetailType) {
            openSelectionList(state.currentDetailType);
        } else {
            showScreen('screen-main');
        }
    });

    // Name input
    document.getElementById('char-name-input')?.addEventListener('input', (e) => {
        state.characterName = e.target.value;
    });

    // Create button
    document.getElementById('create-char-btn')?.addEventListener('click', createCharacter);
});
