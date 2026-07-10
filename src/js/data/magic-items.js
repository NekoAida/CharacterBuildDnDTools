window.dndData = window.dndData || {};

window.dndData.magicItems = {
    "adamantine_armor": {
        name: "Adamantine Armor",
        type: "Armor (any medium or heavy, except hide armor)",
        rarity: "Uncommon",
        description: "This suit of armor is reinforced with adamantine, one of the hardest substances in existence. While you're wearing it, any Critical Hit against you becomes a normal hit.",
        applicableArmor: [
            { name: "Chain Shirt", type: "Medium", ac: "13 + Dex modifier (max 2)", stealth: "--" },
            { name: "Scale Mail", type: "Medium", ac: "14 + Dex modifier (max 2)", stealth: "Disadvantage" },
            { name: "Breastplate", type: "Medium", ac: "14 + Dex modifier (max 2)", stealth: "--" },
            { name: "Half Plate", type: "Medium", ac: "15 + Dex modifier (max 2)", stealth: "Disadvantage" },
            { name: "Ring Mail", type: "Heavy", ac: "14", stealth: "Disadvantage" },
            { name: "Chain Mail", type: "Heavy", ac: "16", stealth: "Disadvantage" },
            { name: "Splint", type: "Heavy", ac: "17", stealth: "Disadvantage" },
            { name: "Plate", type: "Heavy", ac: "18", stealth: "Disadvantage" }
        ],
        notes: "Immunity: Critical Hits, Combat, Warding",
        tags: ["Combat", "Warding"]
    }
    // Template สำหรับ Magic Items อื่นๆ
    // "magic_item_id": { ... }
};
