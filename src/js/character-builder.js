// 1. Data & State Management (เก็บข้อมูลหลักไว้ที่นี่ที่เดียว)
const pointCostTable = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const maxPoints = 27;
const statsList = ["str", "dex", "con", "int", "wis", "cha"];

// State ปัจจุบันของตัวละคร
let characterData = {
    pointsSpent: 0,
    stats: {
        str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8
    }
};

// 2. Logic Functions
// คำนวณ Modifier (เช่น 14 = +2)
const getModifier = (score) => Math.floor((score - 10) / 2);

// ฟังก์ชันสำหรับจัดรูปแบบให้มีเครื่องหมาย + นำหน้าถ้าเป็นค่าบวก
const formatModifier = (mod) => (mod >= 0 ? `+${mod}` : `${mod}`);

// คำนวณแต้ม Point Buy ทั้งหมดที่ใช้ไป
const calculateTotalPointsSpent = () => {
    let total = 0;
    for (let stat of statsList) {
        total += pointCostTable[characterData.stats[stat]];
    }
    return total;
};

// 3. UI Rendering
// สร้างกล่อง Stat บน HTML อัตโนมัติ (ไม่ต้องเขียน HTML ซ้ำ 6 รอบ)
const renderStatBoxes = () => {
    const container = document.getElementById("abilities-container");
    container.innerHTML = ""; // เคลียร์ของเก่า

    statsList.forEach((stat) => {
        const score = characterData.stats[stat];
        const modifier = getModifier(score);

        // เช็คว่ากด + หรือ - ได้ไหม
        const nextCost = pointCostTable[score + 1] - pointCostTable[score];
        const canIncrease = score < 15 && (characterData.pointsSpent + nextCost) <= maxPoints;
        const canDecrease = score > 8;

        const statBox = document.createElement("div");
        statBox.className = "stat-box";
        statBox.innerHTML = `
      <div class="stat-name">${stat.toUpperCase()}</div>
      <div class="stat-modifier">${formatModifier(modifier)}</div>
      <div class="stat-controls">
        <button class="btn-stat" onclick="updateStat('${stat}', -1)" ${!canDecrease ? "disabled" : ""}>-</button>
        <span class="stat-score">${score}</span>
        <button class="btn-stat" onclick="updateStat('${stat}', 1)" ${!canIncrease ? "disabled" : ""}>+</button>
      </div>
    `;
        container.appendChild(statBox);
    });
};

// อัปเดตข้อมูลอื่นๆ บนหน้าจอ (เช่น แต้มคงเหลือ และ Initiative)
const updateUI = () => {
    const pointsRemaining = maxPoints - characterData.pointsSpent;
    document.getElementById("points-remaining").innerText = pointsRemaining;

    // ตัวอย่างการลิงก์ข้อมูล: เอา DEX mod ไปใส่ใน Initiative
    const dexMod = getModifier(characterData.stats.dex);
    document.getElementById("display-init").innerText = formatModifier(dexMod);

    renderStatBoxes();
};

// 4. Actions (ทำงานเมื่อปุ่มถูกกด)
window.updateStat = (stat, change) => {
    const currentScore = characterData.stats[stat];
    const newScore = currentScore + change;

    // ตรวจสอบความถูกต้องเบื้องต้น
    if (newScore >= 8 && newScore <= 15) {
        characterData.stats[stat] = newScore;
        characterData.pointsSpent = calculateTotalPointsSpent();
        updateUI(); // สั่งวาด UI ใหม่ทั้งหมดตาม State ล่าสุด
    }
};

// 5. Initialize (เริ่มทำงานตอนเปิดหน้าเว็บ)
document.addEventListener("DOMContentLoaded", () => {
    characterData.pointsSpent = calculateTotalPointsSpent();
    updateUI();
});