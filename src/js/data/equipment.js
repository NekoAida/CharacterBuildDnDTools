window.dndData = window.dndData || {};

window.dndData.equipment = {
    "shortsword": {
        name: "Shortsword",
        type: "Martial Melee Weapon",
        cost: "10 GP",
        damage: "1d6 Piercing",
        weight: "2 lbs",
        mastery: {
            name: "Vex",
            description: "If you hit a creature with this weapon and deal damage to the creature, you have Advantage on your next attack roll against that creature before the end of your next turn."
        },
        properties: ["Finesse", "Light"],
        description: "Proficiency with a Shortsword allows you to add your proficiency bonus to the attack roll for any attack you make with it.",
        tags: ["Damage", "Combat"]
    }
    // Template สำหรับ Equipment อื่นๆ
    // "item_id": { ... }
};
