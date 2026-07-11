/**
 * Quick Build — Background Data (D&D 2024)
 *
 * HOW TO ADD A NEW BACKGROUND:
 * 1. Copy the template block at the bottom
 * 2. Uncomment it and fill in every field
 * 3. Place the card image in /public/images/quickbuild/<background_id>.png
 * 4. The background will automatically appear in the Quick Build wizard
 */

window.qbData = window.qbData || {};

window.qbData.backgrounds = {

    acolyte: {
        name: "Acolyte",
        description: "You served in a temple, performing rites to a god or pantheon. Under a priest, you studied religion and learned to channel divine power.",
        image: "/images/quickbuild/acolyte.png",
        source: "Player's Handbook",
        feat: "Magic Initiate (Cleric)",
        abilityScores: { wis: 2, int: 1 },
        grantedSkills: ["insight", "religion"],
        detailsPage: "rules/backgrounds/index.html"
    },

    // =========================================================
    //  TEMPLATE — Copy & uncomment to add a new background
    // =========================================================
    /*
    criminal: {
        name: "Criminal",
        description: "You eked out a living in dark alleyways, cutting purses or burgling shops. You were part of a gang or a lone wolf, fending off thieves' guilds and lawbreakers.",
        image: "/images/quickbuild/criminal.png",
        source: "Player's Handbook",
        feat: "Alert",
        abilityScores: { dex: 2, con: 1 },
        grantedSkills: ["sleight_of_hand", "stealth"],
        detailsPage: "rules/backgrounds/index.html"
    },

    sage: {
        name: "Sage",
        description: "You've spent many a long evening studying books and scrolls, learning the lore of the multiverse—even the rudiments of magic—and your mind yearns for more.",
        image: "/images/quickbuild/sage.png",
        source: "Player's Handbook",
        feat: "Magic Initiate (Wizard)",
        abilityScores: { int: 2, wis: 1 },
        grantedSkills: ["arcana", "history"],
        detailsPage: "rules/backgrounds/index.html"
    },

    soldier: {
        name: "Soldier",
        description: "Battle is in your blood, as you began training for war as soon as you reached adulthood. You've put your training to use by waging war to protect the realm.",
        image: "/images/quickbuild/soldier.png",
        source: "Player's Handbook",
        feat: "Savage Attacker",
        abilityScores: { str: 2, con: 1 },
        grantedSkills: ["athletics", "intimidation"],
        detailsPage: "rules/backgrounds/index.html"
    },

    charlatan: {
        name: "Charlatan",
        description: "Once combatant in a war, you now wander in search of adventure, applying your combat skills in various odd jobs.",
        image: "/images/quickbuild/charlatan.png",
        source: "Player's Handbook",
        feat: "Skilled",
        abilityScores: { cha: 2, dex: 1 },
        grantedSkills: ["deception", "sleight_of_hand"],
        detailsPage: "rules/backgrounds/index.html"
    },
    */
};
