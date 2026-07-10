window.dndData = window.dndData || {};

window.dndData.spells = {
    "acid_splash": {
        name: "Acid Splash",
        level: "Cantrip",
        castingTime: "1 Action",
        rangeArea: "60 ft. (5 ft.)",
        components: ["V", "S"],
        duration: "Instantaneous",
        school: "Evocation",
        attackSave: "DEX Save",
        damageEffect: "Acid",
        description: "You create an acidic bubble at a point within range, where it explodes in a 5-foot-radius Sphere. Each creature in that Sphere must succeed on a Dexterity saving throw or take 1d6 Acid damage.",
        upgrades: "Cantrip Upgrade. The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).",
        tags: ["Damage"],
        availableFor: ["Sorcerer", "Wizard", "Artificer"]
    }
    // Template สำหรับ Spell อื่นๆ
    // "spell_id": { ... }
};
