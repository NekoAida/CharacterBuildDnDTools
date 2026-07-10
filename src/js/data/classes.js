window.dndData = window.dndData || {};

window.dndData.classes = {
    "barbarian": {
        name: "Barbarian",
        primaryAbility: "Strength",
        hitPointDie: "1d12",
        hpBase: 12,
        savingThrows: ["str", "con"],
        skillChoices: {
            amount: 2,
            options: ["animal_handling", "athletics", "intimidation", "nature", "perception", "survival"]
        },
        weaponProficiencies: ["Simple", "Martial"],
        armorTraining: ["Light", "Medium", "Shields"],
        startingEquipment: {
            optionA: ["Greataxe", "4 Handaxes", "Explorer's Pack", "15 GP"],
            optionB: "75 GP"
        },
        description: "Barbarians are mighty warriors who are powered by primal forces of the multiverse that manifest as a Rage...",
        multiclass: {
            requirements: { "str": 13 },
            gainedProficiencies: ["Martial weapons", "Shields"]
        },
        features: [
            { level: 1, name: "Rage", profBonus: "+2", rages: 2, rageDamage: "+2", weaponMastery: 2 },
            { level: 2, name: "Danger Sense", profBonus: "+2", rages: 2, rageDamage: "+2", weaponMastery: 2 },
            { level: 3, name: "Barbarian Subclass", profBonus: "+2", rages: 3, rageDamage: "+2", weaponMastery: 2 }
            // Add levels 4-20 based on template above
        ],
        subclasses: {
            "berserker": { 
                name: "Path of the Berserker",
                features: [
                    { level: 3, name: "Frenzy", description: "If you use Reckless Attack while your Rage is active, you deal extra damage..." },
                    { level: 6, name: "Mindless Rage", description: "You have Immunity to the Charmed and Frightened conditions while your Rage is active." }
                ]
            }
        }
    }
    // Template สำหรับ Class อื่นๆ
    // "class_id": { ... }
};
