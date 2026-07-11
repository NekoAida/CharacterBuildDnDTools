/**
 * Quick Build — Data Aggregator
 *
 * This file merges data from the separate category files
 * and adds shared configuration (like suggested names).
 *
 * Data files loaded before this:
 *   - qb-classes.js      → window.qbData.classes
 *   - qb-species.js      → window.qbData.species
 *   - qb-backgrounds.js  → window.qbData.backgrounds
 *
 * DO NOT add class/species/background data here.
 * Add them in their respective files instead.
 */

window.qbData = window.qbData || {};

// Suggested Names (random pool for the name generator)
window.qbData.suggestedNames = [
    "Jirtas", "Iolani", "Crispus", "Gezim", "Vex", "Thorn",
    "Lyra", "Kaelen", "Duskwalker", "Ashara", "Grimjaw", "Nyx",
    "Zephyr", "Valeros", "Seraphina", "Orion", "Ravenna", "Thane"
];
