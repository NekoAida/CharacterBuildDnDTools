window.dndData = window.dndData || {};

window.dndData.feats = {
    "alert": {
        name: "Alert",
        category: "Origin Feat",
        description: "You gain the following benefits.",
        benefits: [
            { name: "Initiative Proficiency", description: "When you roll Initiative, you can add your Proficiency Bonus to the roll." },
            { name: "Initiative Swap", description: "Immediately after you roll Initiative, you can swap your Initiative with the Initiative of one willing ally in the same combat." }
        ],
        tags: ["Origin"]
    }
    // Template สำหรับ Feat อื่นๆ
    // "feat_id": { ... }
};
