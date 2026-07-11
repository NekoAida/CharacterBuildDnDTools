/**
 * Quick Build — Class Data (D&D 2024)
 *
 * HOW TO ADD A NEW CLASS:
 * 1. Copy the template block at the bottom
 * 2. Uncomment it and fill in every field
 * 3. Place the card image in /public/images/quickbuild/<class_id>.png
 * 4. The class will automatically appear in the Quick Build wizard
 */

window.qbData = window.qbData || {};

window.qbData.classes = {

    barbarian: {
        name: "Barbarian",
        tagline: "A Fierce Warrior of Primal Rage",
        tags: ["RAGING WARRIOR", "STRENGTH"],
        description: "Barbarians are mighty warriors who are powered by primal forces of the multiverse that manifest as a Rage.",
        image: "/images/quickbuild/barbarian.png",
        icon: "🪓",
        // --- Quick Build auto-fill data ---
        quickStats: { str: 15, dex: 13, con: 14, int: 8, wis: 10, cha: 12 },
        quickSkills: ["athletics", "perception"],
        quickEquipment: ["Greataxe", "4 Handaxes", "Explorer's Pack"],
        quickGold: 15,
        hitDie: "d12",
        hpBase: 12,
        savingThrows: ["str", "con"],
        // --- Learn More detail data ---
        highlights: [
            "Storm with Rage and charge headlong into danger.",
            "Channel primal forces to fuel uncanny reflexes and heightened senses.",
            "Fight with reckless abandon."
        ],
        startingFeatures: [
            { name: "Rage", description: "Gain extraordinary might and resilience for a short time." },
            { name: "Unarmored Defense", description: "Improve your base Armor Class when you aren't wearing any armor." },
            { name: "Weapon Mastery", description: "Unlock the mastery properties of your chosen weapons." }
        ],
        iconicGear: ["A Greataxe, Greatsword, or Maul", "Bare, lightweight clothing"],
        subclasses: [
            { id: "berserker", name: "Berserker", tagline: "Channel Rage into Violent Fury" },
            { id: "wild-heart", name: "Wild Heart", tagline: "Attune to the Natural World" },
            { id: "world-tree", name: "World Tree", tagline: "Connect to the Cosmic World Tree" },
            { id: "zealot", name: "Zealot", tagline: "Rage Beyond Death Itself" }
        ],
        rulesPage: "rules/classes/classes/barbarian.html"
    },

    // =========================================================
    //  TEMPLATE — Copy & uncomment to add a new class
    // =========================================================
    /*
    fighter: {
        name: "Fighter",
        tagline: "A Master of Martial Combat",
        tags: ["WEAPONS MASTER", "STR + DEX"],
        description: "Fighters exhibit an unparalleled prowess with weapons and armor, using them to mete out and defy death.",
        image: "/images/quickbuild/fighter.png",
        icon: "⚔️",
        quickStats: { str: 15, dex: 14, con: 13, int: 10, wis: 12, cha: 8 },
        quickSkills: ["athletics", "perception"],
        quickEquipment: ["Chain Mail", "Longsword", "Shield", "Light Crossbow", "20 Bolts"],
        quickGold: 8,
        hitDie: "d10",
        hpBase: 10,
        savingThrows: ["str", "con"],
        highlights: [
            "Master every weapon and fighting style.",
            "Wear the heaviest armor and wield the mightiest shields.",
            "Push beyond your limits with Action Surge."
        ],
        startingFeatures: [
            { name: "Fighting Style", description: "Adopt a particular style of fighting as your specialty." },
            { name: "Second Wind", description: "Draw on your stamina to heal yourself." },
            { name: "Weapon Mastery", description: "Unlock the mastery properties of your chosen weapons." }
        ],
        iconicGear: ["A Longsword and Shield, or a Greatsword", "Heavy plate armor"],
        subclasses: [
            { id: "champion", name: "Champion", tagline: "Hone Raw Physical Might" },
            { id: "battle-master", name: "Battle Master", tagline: "Employ Tactical Maneuvers" },
            { id: "eldritch-knight", name: "Eldritch Knight", tagline: "Blend Martial Skill with Arcane Magic" },
            { id: "psi-warrior", name: "Psi Warrior", tagline: "Augment Combat with Psionic Power" }
        ],
        rulesPage: "rules/classes/classes/fighter.html"
    },

    bard: {
        name: "Bard",
        tagline: "An Inspiring Performer and Storyteller",
        tags: ["INSPIRING PERFORMER", "CHARISMA"],
        description: "Bards are expert at inspiring others, soothing hurts, disheartening foes, and creating illusions.",
        image: "/images/quickbuild/bard.png",
        icon: "🎵",
        quickStats: { str: 8, dex: 14, con: 12, int: 10, wis: 13, cha: 15 },
        quickSkills: ["performance", "persuasion"],
        quickEquipment: ["Rapier", "Entertainer's Pack", "Lute"],
        quickGold: 10,
        hitDie: "d8",
        hpBase: 8,
        savingThrows: ["dex", "cha"],
        highlights: [
            "Inspire allies with magical music and words.",
            "Cast spells drawn from every school of magic.",
            "Know a little bit about everything with Jack of All Trades."
        ],
        startingFeatures: [
            { name: "Bardic Inspiration", description: "Inspire others through stirring words or music." },
            { name: "Spellcasting", description: "Cast spells through your musical or artistic talents." }
        ],
        iconicGear: ["A Rapier or Shortsword", "A musical instrument"],
        subclasses: [
            { id: "college-of-lore", name: "College of Lore", tagline: "Collect Knowledge and Stories" },
            { id: "college-of-valor", name: "College of Valor", tagline: "Inspire Heroism in Battle" }
        ],
        rulesPage: "rules/classes/classes/bard.html"
    },
    */
};
