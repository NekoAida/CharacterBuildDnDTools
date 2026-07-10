window.dndData = window.dndData || {};

window.dndData.backgrounds = {
    "acolyte": {
        name: "Acolyte",
        description: "You devoted yourself to service in a temple, either nestled in a town or secluded in a sacred grove...",
        abilityScores: ["int", "wis", "cha"],
        feat: "Magic Initiate (Cleric)",
        grantedSkills: ["insight", "religion"],
        toolProficiencies: ["Calligrapher's Supplies"],
        startingEquipment: {
            optionA: ["Calligrapher's Supplies", "Book (prayers)", "Holy Symbol", "Parchment (10 sheets)", "Robe", "8 GP"],
            optionB: "50 GP"
        }
    }
    // Template สำหรับ Background อื่นๆ
    // "bg_id": { ... }
};
