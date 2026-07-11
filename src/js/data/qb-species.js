/**
 * Quick Build — Species (Race) Data (D&D 2024)
 *
 * HOW TO ADD A NEW SPECIES:
 * 1. Copy the template block at the bottom
 * 2. Uncomment it and fill in every field
 * 3. Place the card image in /public/images/quickbuild/<species_id>.png
 * 4. The species will automatically appear in the Quick Build wizard
 */

window.qbData = window.qbData || {};

window.qbData.species = {

    human: {
        name: "Human",
        description: "Found throughout the multiverse, humans are as varied as they are numerous.",
        image: "/images/quickbuild/human.png",
        source: "Player's Handbook",
        traits: [
            { name: "Resourceful", description: "You gain Heroic Inspiration whenever you finish a Long Rest." },
            { name: "Skillful", description: "You gain proficiency in one skill of your choice." },
            { name: "Versatile", description: "You gain an Origin feat of your choice." }
        ],
        speed: 30,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    // =========================================================
    //  TEMPLATE — Copy & uncomment to add a new species
    // =========================================================
    /*
    elf: {
        name: "Elf",
        description: "The elves' curiosity led many of them to explore other planes of existence.",
        image: "/images/quickbuild/elf.png",
        source: "Player's Handbook",
        traits: [
            { name: "Darkvision", description: "You have Darkvision with a range of 60 feet." },
            { name: "Fey Ancestry", description: "You have Advantage on saving throws you make to avoid or end the Charmed condition." },
            { name: "Keen Senses", description: "You have proficiency in the Perception skill." },
            { name: "Trance", description: "You don't need to sleep. Instead, you meditate deeply for 4 hours a day." }
        ],
        speed: 30,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    dwarf: {
        name: "Dwarf",
        description: "Dwarves were raised from the earth in the elder days by a deity of the forge.",
        image: "/images/quickbuild/dwarf.png",
        source: "Player's Handbook",
        traits: [
            { name: "Darkvision", description: "You have Darkvision with a range of 120 feet." },
            { name: "Dwarven Resilience", description: "You have Resistance to Poison damage and Advantage on saves against Poisoned." },
            { name: "Stonecunning", description: "As a Bonus Action, you gain Tremorsense with a range of 60 feet for 10 minutes." }
        ],
        speed: 30,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    dragonborn: {
        name: "Dragonborn",
        description: "The ancestors of dragonborn hatched from the eggs of chromatic and metallic dragons.",
        image: "/images/quickbuild/dragonborn.png",
        source: "Player's Handbook",
        traits: [
            { name: "Breath Weapon", description: "You can use your action to exhale destructive energy." },
            { name: "Damage Resistance", description: "You have Resistance to the damage type associated with your draconic ancestry." },
            { name: "Darkvision", description: "You have Darkvision with a range of 60 feet." }
        ],
        speed: 30,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    gnome: {
        name: "Gnome",
        description: "Gnomes are magic folk created by gods of invention, illusions, and life underground.",
        image: "/images/quickbuild/gnome.png",
        source: "Player's Handbook",
        traits: [
            { name: "Darkvision", description: "You have Darkvision with a range of 60 feet." },
            { name: "Gnomish Cunning", description: "You have Advantage on Intelligence, Wisdom, and Charisma saving throws." }
        ],
        speed: 30,
        size: "Small",
        detailsPage: "rules/species/index.html"
    },

    halfling: {
        name: "Halfling",
        description: "Halflings possess an adventurous spirit that leads them on journeys of discovery.",
        image: "/images/quickbuild/halfling.png",
        source: "Player's Handbook",
        traits: [
            { name: "Brave", description: "You have Advantage on saving throws you make to avoid or end the Frightened condition." },
            { name: "Halfling Nimbleness", description: "You can move through the space of any creature that is a size larger than you." },
            { name: "Lucky", description: "When you roll a 1 on a d20 for a d20 Test, you can reroll the die." }
        ],
        speed: 30,
        size: "Small",
        detailsPage: "rules/species/index.html"
    },

    goliath: {
        name: "Goliath",
        description: "Goliaths are distant descendants of giants that tower over most folk.",
        image: "/images/quickbuild/goliath.png",
        source: "Player's Handbook",
        traits: [
            { name: "Giant Ancestry", description: "You are descended from Giants. Choose a lineage to gain specific benefits." },
            { name: "Large Form", description: "Starting at level 5, you can make yourself Large as a Bonus Action." },
            { name: "Powerful Build", description: "You have Advantage on any saving throw to end the Grappled condition." }
        ],
        speed: 35,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    orc: {
        name: "Orc",
        description: "Orcs have gifts that help them wander great plains, vast caverns, and churning seas.",
        image: "/images/quickbuild/orc.png",
        source: "Player's Handbook",
        traits: [
            { name: "Adrenaline Rush", description: "You can take the Dash action as a Bonus Action and gain Temporary Hit Points." },
            { name: "Darkvision", description: "You have Darkvision with a range of 120 feet." },
            { name: "Relentless Endurance", description: "When reduced to 0 HP, you can drop to 1 HP instead." }
        ],
        speed: 30,
        size: "Medium",
        detailsPage: "rules/species/index.html"
    },

    tiefling: {
        name: "Tiefling",
        description: "Tieflings are either born in the Lower Planes or have fiendish ancestors.",
        image: "/images/quickbuild/tiefling.png",
        source: "Player's Handbook",
        traits: [
            { name: "Darkvision", description: "You have Darkvision with a range of 60 feet." },
            { name: "Fiendish Legacy", description: "You are the recipient of a fiendish legacy that grants you supernatural abilities." },
            { name: "Otherworldly Presence", description: "You know the Thaumaturgy cantrip." }
        ],
        speed: 30,
        size: "Medium or Small",
        detailsPage: "rules/species/index.html"
    },
    */
};
