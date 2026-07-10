window.dndData = window.dndData || {};

window.dndData.races = {
    "human": {
        name: "Human",
        description: "Found throughout the multiverse, humans are as varied as they are numerous...",
        creatureType: "Humanoid",
        size: {
            options: ["Medium", "Small"],
            description: "Medium (about 4-7 feet tall) or Small (about 2-4 feet tall), chosen when you select this species"
        },
        speed: 30,
        traits: [
            { name: "Resourceful", description: "You gain Heroic Inspiration whenever you finish a Long Rest." },
            { name: "Skillful", description: "You gain proficiency in one skill of your choice." },
            { name: "Versatile", description: "You gain an Origin feat of your choice." }
        ],
        grantedSkills: [] // User logic will handle the "choose 1 skill" from Skillful trait
    }
    // Template สำหรับ Race/Species อื่นๆ
    // "race_id": { ... }
};
