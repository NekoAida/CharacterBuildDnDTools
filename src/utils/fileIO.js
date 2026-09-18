/**
 * Character Sheet File I/O (Export & Import JSON)
 */

/**
 * Export character data to a downloadable .json file
 * @param {object} characterData 
 */
export function exportCharacterToJson(characterData) {
  try {
    const jsonString = JSON.stringify(characterData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const charName = (characterData.name || 'adventurer').trim().toLowerCase().replace(/[^a-z0-9]/gi, '_');
    const filename = `${charName || 'character'}_build.json`;

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  } catch (err) {
    console.error('Failed to export character:', err);
    return false;
  }
}

/**
 * Import character data from an uploaded JSON file
 * @param {File} file 
 * @returns {Promise<object>}
 */
export function importCharacterFromJson(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== 'object') {
          reject(new Error('Invalid character file structure'));
          return;
        }
        resolve(parsed);
      } catch (err) {
        reject(new Error('Failed to parse JSON file: ' + err.message));
      }
    };
    reader.onerror = () => reject(new Error('File reading error'));
    reader.readAsText(file);
  });
}
