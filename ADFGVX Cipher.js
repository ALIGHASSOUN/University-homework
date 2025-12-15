const ADFGVX_CHARS = "ADFGVX";
const ALPHANUMERIC_CHARS = "ABCDEFGHIKLMNOPQRSTUVWXYZ0123456789"; // J is replaced by I

// Helper to remove duplicates and 'J', then get a unique character string
function getUniqueKeyString(key) {
  let cleanKey = key.toUpperCase().replace(/[^A-Z0-9]/g, "");
  let keySet = new Set();
  let uniqueKeyString = "";

  // Add unique chars from key
  for (const char of cleanKey) {
    let actualChar = char === "J" ? "I" : char; // Replace J with I
    if (!keySet.has(actualChar)) {
      keySet.add(actualChar);
      uniqueKeyString += actualChar;
    }
  }

  // Add remaining alphanumeric chars (A-Z, 0-9)
  for (const char of ALPHANUMERIC_CHARS) {
    if (!keySet.has(char)) {
      keySet.add(char);
      uniqueKeyString += char;
    }
  }
  return uniqueKeyString;
}

// 1. Substitution Matrix Generation (Polybius Square)
/**
 * @param {string} substitutionKey
 * @returns {Array<Array<string>>} 6x6 substitution matrix
 */
function createSubstitutionMatrix(substitutionKey) {
  const uniqueKeyString = getUniqueKeyString(substitutionKey);
  let matrix = [];
  let k = 0;
  for (let i = 0; i < 6; i++) {
    matrix[i] = [];
    for (let j = 0; j < 6; j++) {
      matrix[i][j] = uniqueKeyString[k++];
    }
  }
  return matrix;
}

// Helper to find coordinates [row, col] of a character in the matrix
function findCharCoordinates(char, matrix) {
  let actualChar = char === "J" ? "I" : char.toUpperCase();
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      if (matrix[r][c] === actualChar) {
        return [r, c];
      }
    }
  }
  return [-1, -1];
}

// 2. Encryption (Substitution and Transposition)
/**
 * @param {string} plaintext
 * @param {Array<Array<string>>} subMatrix
 * @param {string} transpositionKey
 * @returns {string} Encrypted ADFGVX ciphertext
 */
function encryptADFGVX(plaintext, subMatrix, transpositionKey) {
  let cleanedPlaintext = plaintext.toUpperCase().replace(/[^A-Z0-9]/g, "");
  let subOutput = ""; // Intermediate output after substitution

  // Step 1: Substitution (Polybius Square)
  for (const char of cleanedPlaintext) {
    const [row, col] = findCharCoordinates(char, subMatrix);
    if (row !== -1 && col !== -1) {
      subOutput += ADFGVX_CHARS[row] + ADFGVX_CHARS[col];
    } else {
      console.warn(`Character '${char}' not found. Skipping.`);
    }
  }

  // Step 2: Transposition (Columnar Transposition)
  const cleanTranspositionKey = transpositionKey
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
  const numCols = cleanTranspositionKey.length;

  // Fill columns
  let columns = Array(numCols)
    .fill(0)
    .map(() => []);
  let charIndex = 0;

  // Fill the grid/columns row by row
  while (charIndex < subOutput.length) {
    for (let c = 0; c < numCols && charIndex < subOutput.length; c++) {
      columns[c].push(subOutput[charIndex++]);
    }
  }

  // Sort columns based on transpositionKey alphabetically
  let keyWithIndices = cleanTranspositionKey
    .split("")
    .map((char, index) => ({ char, index }));
  keyWithIndices.sort((a, b) => a.char.localeCompare(b.char));

  let finalCiphertext = "";
  for (const keyItem of keyWithIndices) {
    const originalIndex = keyItem.index; // Column index to read
    finalCiphertext += columns[originalIndex].join("");
  }

  return finalCiphertext;
}

// Demo
const subKey = "PHQGMEAYLNFDXKRZSOBCUWTVI";
const transKey = "GERMAN";
const plaintext = "ATTACKATDAWN123";

// 1. Substitution Matrix Generation
const substitutionMatrix = createSubstitutionMatrix(subKey);
console.log("--- Substitution Matrix (6x6) ---");
substitutionMatrix.forEach((row) => console.log(row.join(" ")));

// 2. Encryption
const encryptedText = encryptADFGVX(plaintext, substitutionMatrix, transKey);
console.log("\nOriginal Plaintext: " + plaintext);
console.log("Transposition Key: " + transKey);
console.log("Encrypted ADFGVX: " + encryptedText);
