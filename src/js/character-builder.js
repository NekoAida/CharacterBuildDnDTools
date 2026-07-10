// 1. Data & State Management
const pointCostTable = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const maxPoints = 27;
const statsList = ["str", "dex", "con", "int", "wis", "cha"];

const allSkills = [
    { id: "acrobatics", name: "Acrobatics", stat: "dex" },
    { id: "animal_handling", name: "Animal Handling", stat: "wis" },
    { id: "arcana", name: "Arcana", stat: "int" },
    { id: "athletics", name: "Athletics", stat: "str" },
    { id: "deception", name: "Deception", stat: "cha" },
    { id: "history", name: "History", stat: "int" },
    { id: "insight", name: "Insight", stat: "wis" },
    { id: "intimidation", name: "Intimidation", stat: "cha" },
    { id: "investigation", name: "Investigation", stat: "int" },
    { id: "medicine", name: "Medicine", stat: "wis" },
    { id: "nature", name: "Nature", stat: "int" },
    { id: "perception", name: "Perception", stat: "wis" },
    { id: "performance", name: "Performance", stat: "cha" },
    { id: "persuasion", name: "Persuasion", stat: "cha" },
    { id: "religion", name: "Religion", stat: "int" },
    { id: "sleight_of_hand", name: "Sleight of Hand", stat: "dex" },
    { id: "stealth", name: "Stealth", stat: "dex" },
    { id: "survival", name: "Survival", stat: "wis" }
];

let characterData = {
    pointsSpent: 0,
    level: 1,
    stats: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 },
    baseStats: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }, // For ASI increment tracking
    asiPoints: 0,
    proficiencies: { saves: [], skills: [] },

    // Track previous dropdown states to know when they change
    prev: { class: "", bg: "", race: "", level: 1 },

    // User Choices
    selections: {
        classEquip: null, // "A" or "B"
        bgEquip: null,
        skillChoices: [], // Array of chosen skill IDs
        asi: {} // e.g. { "4": "stat", "8": "feat_alert" }
    }
};

// 2. Tab Navigation
window.switchTab = (tabId, btnElement) => {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.sidebar-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(`tab-${tabId}`).classList.add('active');
    if (btnElement) btnElement.classList.add('active');
};

// 3. Logic Functions
const getModifier = (score) => Math.floor((score - 10) / 2);
const formatModifier = (mod) => (mod >= 0 ? `+${mod}` : `${mod}`);
const getProficiencyBonus = (level) => Math.ceil(level / 4) + 1;

const calculateTotalPointsSpent = () => {
    let total = 0;
    for (let stat of statsList) {
        total += pointCostTable[characterData.baseStats[stat]] || 0;
    }
    return total;
};

// 4. Populate Dropdowns
const populateDropdowns = () => {
    const data = window.dndData;
    if (!data) return;

    const raceSel = document.getElementById("char-race");
    raceSel.innerHTML = '<option value="">Select Race</option>';
    for (const key in data.races) raceSel.innerHTML += `<option value="${key}">${data.races[key].name}</option>`;

    const classSel = document.getElementById("char-class");
    classSel.innerHTML = '<option value="">Select Class</option>';
    for (const key in data.classes) classSel.innerHTML += `<option value="${key}">${data.classes[key].name}</option>`;

    const levelSel = document.getElementById("char-level");
    levelSel.innerHTML = '';
    for (let i = 1; i <= 20; i++) levelSel.innerHTML += `<option value="${i}">Level ${i}</option>`;

    const bgSel = document.getElementById("char-background");
    bgSel.innerHTML = '<option value="">Select Background</option>';
    for (const key in data.backgrounds) bgSel.innerHTML += `<option value="${key}">${data.backgrounds[key].name}</option>`;

    classSel.addEventListener('change', handleStateChanges);
    bgSel.addEventListener('change', handleStateChanges);
    raceSel.addEventListener('change', handleStateChanges);
    levelSel.addEventListener('change', handleStateChanges);

    // Populate Quick Build dropdowns
    const qbRaceSel = document.getElementById("qb-select-race");
    if (qbRaceSel) {
        qbRaceSel.innerHTML = '<option value="">SEE OPTIONS</option>';
        for (const key in data.races) qbRaceSel.innerHTML += `<option value="${key}">${data.races[key].name}</option>`;
    }
    const qbClassSel = document.getElementById("qb-select-class");
    if (qbClassSel) {
        qbClassSel.innerHTML = '<option value="">SEE OPTIONS</option>';
        for (const key in data.classes) qbClassSel.innerHTML += `<option value="${key}">${data.classes[key].name}</option>`;
    }
    const qbBgSel = document.getElementById("qb-select-bg");
    if (qbBgSel) {
        qbBgSel.innerHTML = '<option value="">SEE OPTIONS</option>';
        for (const key in data.backgrounds) qbBgSel.innerHTML += `<option value="${key}">${data.backgrounds[key].name}</option>`;
    }
};

const updateSubclassVisibility = () => {
    const level = characterData.level;
    const classKey = document.getElementById("char-class").value;
    const subclassSel = document.getElementById("char-subclass");

    // Save current subclass value before clearing
    const currentSubclass = subclassSel.value;

    if (level >= 3 && classKey && window.dndData.classes[classKey]) {
        subclassSel.style.display = "inline-block";
        const subclasses = window.dndData.classes[classKey].subclasses;
        subclassSel.innerHTML = '<option value="">Select Subclass</option>';
        for (const sub in subclasses) {
            subclassSel.innerHTML += `<option value="${sub}">${subclasses[sub].name}</option>`;
        }
        // Restore value if still valid
        if (subclasses && subclasses[currentSubclass]) {
            subclassSel.value = currentSubclass;
        }
    } else {
        subclassSel.style.display = "none";
        subclassSel.innerHTML = '';
    }
    subclassSel.removeEventListener('change', updateUI);
    subclassSel.addEventListener('change', updateUI);
};

// State Manager - Handles resets and triggers Modals
const handleStateChanges = async () => {
    const classKey = document.getElementById("char-class").value;
    const bgKey = document.getElementById("char-background").value;
    const raceKey = document.getElementById("char-race").value;
    const level = parseInt(document.getElementById("char-level").value, 10);
    const data = window.dndData;

    characterData.level = level;

    // Check resets
    if (classKey !== characterData.prev.class) {
        characterData.selections.classEquip = null;
        characterData.selections.skillChoices = [];
    }
    if (bgKey !== characterData.prev.bg) {
        characterData.selections.bgEquip = null;
    }

    characterData.prev = { class: classKey, bg: bgKey, race: raceKey, level: level };

    updateSubclassVisibility();

    // Trigger Modals if needed (await them sequentially)
    if (classKey && !characterData.selections.classEquip && data.classes[classKey].startingEquipment) {
        const choice = await openChoiceModal(
            `Choose Starting Equipment for ${data.classes[classKey].name}`,
            `Option A: ${data.classes[classKey].startingEquipment.optionA.join(", ")}<br>Option B: ${data.classes[classKey].startingEquipment.optionB}`,
            [
                { label: "Choose Option A (Items)", value: "A" },
                { label: "Choose Option B (Gold)", value: "B" }
            ]
        );
        characterData.selections.classEquip = choice;
    }

    if (bgKey && !characterData.selections.bgEquip && data.backgrounds[bgKey].startingEquipment) {
        const choice = await openChoiceModal(
            `Choose Starting Equipment for ${data.backgrounds[bgKey].name}`,
            `Option A: ${data.backgrounds[bgKey].startingEquipment.optionA.join(", ")}<br>Option B: ${data.backgrounds[bgKey].startingEquipment.optionB}`,
            [
                { label: "Choose Option A (Items)", value: "A" },
                { label: "Choose Option B (Gold)", value: "B" }
            ]
        );
        characterData.selections.bgEquip = choice;
    }

    // ASI Check for levels 4, 8, 12, 16, 19
    const asiLevels = [4, 8, 12, 16, 19];
    for (let l of asiLevels) {
        if (level >= l && !characterData.selections.asi[l]) {
            const choice = await openChoiceModal(
                `Level ${l} Ability Score Improvement`,
                `You have reached level ${l}. Choose to either increase your ability scores by 2 points total (added directly on the main sheet) or pick a Feat.`,
                [
                    { label: "+2 Ability Score Points", value: "stat" },
                    { label: "Choose a Feat", value: "feat" }
                ]
            );
            characterData.selections.asi[l] = choice;
            if (choice === "stat") characterData.asiPoints += 2;
            if (choice === "feat") {
                // Simplified feat granting for now
                characterData.selections.asi[l] = "feat_alert";
            }
        }
        if (level < l && characterData.selections.asi[l]) {
            // Revoke ASI if level decreased
            delete characterData.selections.asi[l];
        }
    }

    // Recalculate ASI points based on current selections
    let totalAsiGranted = 0;
    for (const l in characterData.selections.asi) {
        if (characterData.selections.asi[l] === "stat") totalAsiGranted += 2;
    }
    let pointsSpentOnStats = 0;
    for (const stat of statsList) {
        pointsSpentOnStats += (characterData.stats[stat] - characterData.baseStats[stat]);
    }

    characterData.asiPoints = totalAsiGranted - pointsSpentOnStats;

    if (characterData.asiPoints < 0) {
        // They lost ASI points they already spent, so reset stats to base
        for (const stat of statsList) {
            characterData.stats[stat] = characterData.baseStats[stat];
        }
        characterData.asiPoints = totalAsiGranted;
    }

    updateUI();
};

const openChoiceModal = (title, contentHTML, optionsArray) => {
    return new Promise((resolve) => {
        const dialog = document.getElementById("choice-modal");
        document.getElementById("modal-title").innerText = title;
        document.getElementById("modal-content").innerHTML = contentHTML;

        const optsContainer = document.getElementById("modal-options");
        optsContainer.innerHTML = "";

        optionsArray.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "btn-primary";
            btn.innerText = opt.label;
            btn.onclick = () => {
                dialog.close();
                resolve(opt.value);
            };
            optsContainer.appendChild(btn);
        });

        dialog.showModal();
    });
};

// 5. Data Rendering & Updating
const updateProficiencies = () => {
    const data = window.dndData;
    const classKey = document.getElementById("char-class").value;
    const bgKey = document.getElementById("char-background").value;
    const raceKey = document.getElementById("char-race").value;

    let saves = [];
    let skills = [];

    if (classKey && data.classes[classKey]) saves = saves.concat(data.classes[classKey].savingThrows || []);
    if (bgKey && data.backgrounds[bgKey]) skills = skills.concat(data.backgrounds[bgKey].grantedSkills || []);
    if (raceKey && data.races[raceKey]) skills = skills.concat(data.races[raceKey].grantedSkills || []);

    // Add user's chosen skills
    skills = skills.concat(characterData.selections.skillChoices);

    characterData.proficiencies.saves = [...new Set(saves)];
    characterData.proficiencies.skills = [...new Set(skills)];
};

const updateInventoryAndFeatures = () => {
    const data = window.dndData;
    const classKey = document.getElementById("char-class").value;
    const bgKey = document.getElementById("char-background").value;
    const raceKey = document.getElementById("char-race").value;
    const subclassKey = document.getElementById("char-subclass")?.value;

    let items = [];
    let gold = 0;
    let featuresHtml = "";

    // Parse Class
    if (classKey && data.classes[classKey]) {
        const cls = data.classes[classKey];
        if (characterData.selections.classEquip === "A" && cls.startingEquipment.optionA) {
            items = items.concat(cls.startingEquipment.optionA);
        } else if (characterData.selections.classEquip === "B" && cls.startingEquipment.optionB) {
            gold += parseInt(cls.startingEquipment.optionB) || 0;
        }

        // Add features up to level
        featuresHtml += `<div class="panel-header">${cls.name} Features</div>`;
        cls.features?.forEach(f => {
            if (f.level <= characterData.level) {
                featuresHtml += `<div class="list-item" style="display:block;"><strong>${f.name}</strong> (Lvl ${f.level})<br><span style="font-size:0.8rem; color:#aaa;">${f.description || ''}</span></div>`;
            }
        });

        if (subclassKey && cls.subclasses[subclassKey]) {
            featuresHtml += `<div class="panel-header">${cls.subclasses[subclassKey].name} Features</div>`;
            cls.subclasses[subclassKey].features?.forEach(f => {
                if (f.level <= characterData.level) {
                    featuresHtml += `<div class="list-item" style="display:block;"><strong>${f.name}</strong> (Lvl ${f.level})<br><span style="font-size:0.8rem; color:#aaa;">${f.description || ''}</span></div>`;
                }
            });
        }
    }

    // Parse Background
    if (bgKey && data.backgrounds[bgKey]) {
        const bg = data.backgrounds[bgKey];
        if (characterData.selections.bgEquip === "A" && bg.startingEquipment.optionA) {
            items = items.concat(bg.startingEquipment.optionA);
        } else if (characterData.selections.bgEquip === "B" && bg.startingEquipment.optionB) {
            gold += parseInt(bg.startingEquipment.optionB) || 0;
        }
    }

    // Parse Race
    if (raceKey && data.races[raceKey]) {
        featuresHtml += `<div class="panel-header">${data.races[raceKey].name} Traits</div>`;
        data.races[raceKey].traits?.forEach(t => {
            featuresHtml += `<div class="list-item" style="display:block;"><strong>${t.name}</strong><br><span style="font-size:0.8rem; color:#aaa;">${t.description}</span></div>`;
        });
    }

    // Feats from ASI
    const asiLevels = [4, 8, 12, 16, 19];
    let featHtml = "";
    asiLevels.forEach(l => {
        if (characterData.selections.asi[l] && characterData.selections.asi[l].startsWith("feat_")) {
            const featKey = characterData.selections.asi[l].replace("feat_", "");
            if (data.feats && data.feats[featKey]) {
                featHtml += `<div class="list-item" style="display:block;"><strong>${data.feats[featKey].name}</strong><br><span style="font-size:0.8rem; color:#aaa;">${data.feats[featKey].description}</span></div>`;
            }
        }
    });
    if (featHtml) featuresHtml += `<div class="panel-header">Feats</div>` + featHtml;

    // Render Inventory
    document.getElementById("inv-gp").value = gold;
    const invList = document.getElementById("inventory-list");
    if (items.length > 0) {
        invList.innerHTML = items.map(i => `<div class="list-item"><span style="flex-grow:1;">${i}</span></div>`).join('');
    } else {
        invList.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">No items in inventory.</div>`;
    }

    // Render Features
    const featList = document.getElementById("features-list");
    if (featuresHtml) {
        featList.innerHTML = featuresHtml;
    } else {
        featList.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">No features available.</div>`;
    }
};

const renderStatBoxes = () => {
    const container = document.getElementById("abilities-container");
    if (!container) return;
    container.innerHTML = "";

    // Show ASI points remaining banner above stats if points exist
    let asiBanner = "";
    if (characterData.asiPoints > 0) {
        asiBanner = `<div style="width: 100%; background: #242; color: #afa; padding: 0.5rem; text-align: center; border-radius: 4px; margin-bottom: 1rem;">ASI Points Available: ${characterData.asiPoints}</div>`;
    }

    let statsHtml = asiBanner;
    statsList.forEach((stat) => {
        const score = characterData.stats[stat];
        const modifier = getModifier(score);

        statsHtml += `
            <div class="stat-shield">
                <div class="stat-name">${stat.toUpperCase()}</div>
                <div class="stat-modifier">${formatModifier(modifier)}</div>
                <input type="number" class="stat-score-input" value="${score}" min="8" max="20" onchange="setStat('${stat}', this.value)">
            </div>
        `;
    });
    container.innerHTML = statsHtml;
};

const renderSavesAndSkills = () => {
    const pb = getProficiencyBonus(characterData.level);

    // Saves
    const savesCont = document.getElementById("saves-container");
    if (savesCont) {
        savesCont.innerHTML = "";
        statsList.forEach(stat => {
            const isProf = characterData.proficiencies.saves.includes(stat);
            const mod = getModifier(characterData.stats[stat]) + (isProf ? pb : 0);

            savesCont.innerHTML += `
                <div class="list-item">
                    <div class="prof-bubble ${isProf ? 'proficient' : ''}"></div>
                    <span class="stat-tag">${stat.toUpperCase()}</span>
                    <span class="skill-mod">${formatModifier(mod)}</span>
                </div>
            `;
        });
    }

    // Skills
    const skillsCont = document.getElementById("skills-container");
    const classKey = document.getElementById("char-class").value;
    let allowedChoices = [];
    let choiceLimit = 0;

    if (classKey && window.dndData.classes[classKey]?.skillChoices) {
        allowedChoices = window.dndData.classes[classKey].skillChoices.options || [];
        choiceLimit = window.dndData.classes[classKey].skillChoices.amount || 0;
    }

    // Update Banner
    const banner = document.getElementById("skill-choice-banner");
    if (choiceLimit > 0) {
        const remaining = choiceLimit - characterData.selections.skillChoices.length;
        if (remaining > 0) {
            banner.style.display = 'block';
            banner.innerHTML = `You can choose <strong>${remaining}</strong> more skill(s) from your class. Highlighted below.`;
        } else {
            banner.style.display = 'none';
        }
    } else {
        banner.style.display = 'none';
    }

    if (skillsCont) {
        skillsCont.innerHTML = "";
        allSkills.forEach(skill => {
            const isAutoProf = characterData.proficiencies.skills.includes(skill.id) && !characterData.selections.skillChoices.includes(skill.id);
            const isChosen = characterData.selections.skillChoices.includes(skill.id);
            const isProf = isAutoProf || isChosen;
            const baseStat = characterData.stats[skill.stat];
            const mod = getModifier(baseStat) + (isProf ? pb : 0);

            const canChoose = allowedChoices.includes(skill.id) && !isAutoProf;
            const limitReached = characterData.selections.skillChoices.length >= choiceLimit;

            let rowStyle = "";
            let clickHandler = "";

            if (isChosen) {
                rowStyle = "border-left: 3px solid #d4af37; background: rgba(212, 175, 55, 0.1);";
                clickHandler = `onclick="toggleSkillChoice('${skill.id}', ${choiceLimit})" style="cursor:pointer;" title="Click to unchoose this skill"`;
            } else if (canChoose && !limitReached) {
                rowStyle = "border-left: 3px solid #666; background: rgba(255, 255, 255, 0.05);";
                clickHandler = `onclick="toggleSkillChoice('${skill.id}', ${choiceLimit})" style="cursor:pointer;" title="Click to choose this skill"`;
            }

            skillsCont.innerHTML += `
                <div class="list-item" style="${rowStyle}" ${clickHandler}>
                    <div class="prof-bubble ${isProf ? 'proficient' : ''}"></div>
                    <span class="stat-tag">${skill.stat.toUpperCase()}</span>
                    <span class="skill-name">${skill.name}</span>
                    <span class="skill-mod">${formatModifier(mod)}</span>
                    <span class="skill-score">${baseStat}</span>
                </div>
            `;
        });
    }
};

window.toggleSkillChoice = (skillId, limit) => {
    const idx = characterData.selections.skillChoices.indexOf(skillId);
    if (idx > -1) {
        characterData.selections.skillChoices.splice(idx, 1);
    } else {
        if (characterData.selections.skillChoices.length < limit) {
            characterData.selections.skillChoices.push(skillId);
        } else {
            alert(`You can only choose ${limit} skills.`);
        }
    }
    updateUI();
};

const updateUI = () => {
    updateProficiencies();
    updateInventoryAndFeatures();

    const pointsRemaining = maxPoints - characterData.pointsSpent;
    const pointsEl = document.getElementById("points-remaining");
    if (pointsEl) pointsEl.innerText = pointsRemaining;

    const banner = document.getElementById("point-buy-banner");
    if (banner) {
        if (characterData.pointsSpent >= maxPoints && characterData.asiPoints === 0) {
            banner.style.display = 'none';
        } else {
            banner.style.display = 'flex';
        }
    }

    const dexMod = getModifier(characterData.stats.dex);
    const initEl = document.getElementById("display-init");
    if (initEl) initEl.innerText = formatModifier(dexMod);

    renderStatBoxes();
    renderSavesAndSkills();
};

window.setStat = (stat, value) => {
    let newScore = parseInt(value, 10);
    if (isNaN(newScore) || newScore < 8) newScore = 8;

    // Cap at 20 normally
    if (newScore > 20) newScore = 20;

    const diff = newScore - characterData.stats[stat];

    // If they are spending ASI points (independent of point buy)
    if (diff > 0 && characterData.asiPoints > 0) {
        characterData.stats[stat] = newScore;
        characterData.asiPoints -= diff;
        updateUI();
        return;
    }

    // Otherwise standard point buy Logic
    let currentBaseScore = characterData.baseStats[stat];

    // Calculate difference being asked for Point Buy
    let newBaseScore = currentBaseScore + diff;
    if (newBaseScore > 15) {
        alert("Point buy maximum is 15 before ASI/Racial bonuses!");
        updateUI();
        return;
    }

    characterData.baseStats[stat] = newBaseScore;
    let newPoints = calculateTotalPointsSpent();

    if (newPoints > maxPoints) {
        characterData.baseStats[stat] = currentBaseScore; // revert
        alert("Not enough points!");
    } else {
        characterData.pointsSpent = newPoints;
        characterData.stats[stat] = newScore;
    }
    updateUI();
};

document.addEventListener("DOMContentLoaded", () => {
    populateDropdowns();
    characterData.pointsSpent = calculateTotalPointsSpent();
    updateUI();
});

// =========================================================
// Start Screen & Quick Build Logic
// =========================================================

window.startStandard = () => {
    document.getElementById("builder-start").classList.remove("active");
    setTimeout(() => {
        document.getElementById("builder-start").style.display = "none";
        document.getElementById("builder-main").style.display = "block";
        document.getElementById("builder-sidebar").style.display = "flex";
    }, 300); // Wait for fade out
};

window.openQuickBuildDialog = () => {
    document.getElementById("builder-start").classList.remove("active");
    setTimeout(() => {
        document.getElementById("builder-start").style.display = "none";
        const qbScreen = document.getElementById("quick-build-screen");
        qbScreen.style.display = "flex";
        
        // Use requestAnimationFrame to ensure display block is applied before adding active
        requestAnimationFrame(() => {
            qbScreen.classList.add("active");
        });
    }, 300);
};

window.backToStart = () => {
    document.getElementById("quick-build-screen").classList.remove("active");
    setTimeout(() => {
        document.getElementById("quick-build-screen").style.display = "none";
        const startScreen = document.getElementById("builder-start");
        startScreen.style.display = "flex";
        
        requestAnimationFrame(() => {
            startScreen.classList.add("active");
        });
    }, 300);
};

window.updateQbCard = (type) => {
    let selectId = '';
    let cardId = '';
    
    if (type === 'class') { selectId = 'qb-select-class'; cardId = 'qb-card-class'; }
    if (type === 'species') { selectId = 'qb-select-race'; cardId = 'qb-card-species'; }
    if (type === 'bg') { selectId = 'qb-select-bg'; cardId = 'qb-card-bg'; }
    
    const val = document.getElementById(selectId).value;
    const card = document.getElementById(cardId);
    
    if (val) {
        card.style.borderColor = "var(--accent-gold)";
        card.querySelector('.qb-card-bg-overlay').style.background = "linear-gradient(to top, rgba(37,38,43,1) 0%, rgba(212,175,55,0.1) 100%)";
    } else {
        card.style.borderColor = "transparent";
        card.querySelector('.qb-card-bg-overlay').style.background = "linear-gradient(to top, rgba(37,38,43,1) 0%, rgba(37,38,43,0.3) 100%)";
    }
};

window.randomizeSelect = (selectId) => {
    const sel = document.getElementById(selectId);
    const options = sel.options;
    // skip the first option which is empty
    if (options.length > 1) {
        const randomIdx = Math.floor(Math.random() * (options.length - 1)) + 1;
        sel.selectedIndex = randomIdx;
        // trigger onchange
        const event = new Event('change');
        sel.dispatchEvent(event);
    }
};

window.executeQuickBuild = async () => {
    const race = document.getElementById("qb-select-race").value;
    const cls = document.getElementById("qb-select-class").value;
    const bg = document.getElementById("qb-select-bg").value;
    const charName = document.getElementById("qb-char-name").value || "Nameless Adventurer";
    
    if (!race || !cls || !bg) {
        alert("Please select a Class, Species, and Background to proceed.");
        return;
    }

    document.getElementById("char-name").value = charName;

    // Standard array: 15, 14, 13, 12, 10, 8
    const standardArray = [15, 14, 13, 12, 10, 8];
    // Map of optimal primary stats by class
    const optimalStats = {
        "barbarian": ["str", "con", "dex", "wis", "cha", "int"],
        "bard": ["cha", "dex", "con", "wis", "int", "str"],
        "cleric": ["wis", "con", "str", "dex", "cha", "int"],
        "druid": ["wis", "con", "dex", "int", "cha", "str"],
        "fighter": ["str", "con", "dex", "wis", "int", "cha"],
        "monk": ["dex", "wis", "con", "str", "int", "cha"],
        "paladin": ["str", "cha", "con", "wis", "dex", "int"],
        "ranger": ["dex", "wis", "con", "str", "int", "cha"],
        "rogue": ["dex", "int", "con", "wis", "cha", "str"],
        "sorcerer": ["cha", "con", "dex", "wis", "int", "str"],
        "warlock": ["cha", "con", "dex", "wis", "int", "str"],
        "wizard": ["int", "con", "dex", "wis", "cha", "str"]
    };

    const statPriority = optimalStats[cls] || ["str", "dex", "con", "int", "wis", "cha"];
    
    // Assign standard array based on priority
    for (let i = 0; i < standardArray.length; i++) {
        const statName = statPriority[i];
        characterData.baseStats[statName] = standardArray[i];
        characterData.stats[statName] = standardArray[i];
    }
    
    // Auto-select Class and Race in the main dropdowns
    document.getElementById("char-race").value = race;
    document.getElementById("char-class").value = cls;
    document.getElementById("char-background").value = bg;
    
    // Re-run handleStateChanges logic directly to bypass modals where possible
    characterData.prev.class = cls;
    characterData.prev.race = race;
    characterData.prev.bg = bg;
    characterData.level = 1;
    document.getElementById("char-level").value = 1;

    // Auto select equipment (Option A)
    characterData.selections.classEquip = "A";
    characterData.selections.bgEquip = "A";

    // Auto select skills
    const classData = window.dndData.classes[cls];
    if (classData && classData.skillChoices) {
        const amount = classData.skillChoices.amount || 2;
        const options = classData.skillChoices.options || [];
        characterData.selections.skillChoices = options.slice(0, amount);
    }

    // Refresh UI
    characterData.pointsSpent = maxPoints; // Effectively lock point buy
    updateSubclassVisibility();
    updateUI();

    // Switch to details tab and hide quick build screen
    document.getElementById("quick-build-screen").classList.remove("active");
    document.getElementById("quick-build-screen").style.display = "none";
    document.getElementById("builder-main").style.display = "block";
    document.getElementById("builder-sidebar").style.display = "flex";
};