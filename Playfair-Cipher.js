const ALPHABET = "ABCDEFGHIKLMNOPQRSTUVWXYZ"; // Note: J is excluded

// 1. Key Matrix Generation
/**
 * @param {string} keyword
 * @returns {Array<Array<string>>} 5x5 matrix
 */
function createKeyMatrix(keyword) {
  let key = keyword.toUpperCase().replace(/[^A-Z]/g, "");
  let keySet = new Set();
  let matrix = [];

  let fullKeyString = "";

  // Step 1: Add keyword letters (excluding duplicates and J)
  for (const char of key) {
    if (char !== "J" && !keySet.has(char)) {
      keySet.add(char);
      fullKeyString += char;
    }
  }

  // Step 2: Add remaining alphabet letters (excluding J)
  for (const char of ALPHABET) {
    if (!keySet.has(char)) {
      keySet.add(char);
      fullKeyString += char;
    }
  }

  // Step 3: Form the 5x5 matrix
  let k = 0;
  for (let i = 0; i < 5; i++) {
    matrix[i] = [];
    for (let j = 0; j < 5; j++) {
      matrix[i][j] = fullKeyString[k++];
    }
  }

  return matrix;
}

// 2. Plaintext Preprocessing and Digraphs Formation
/**
 * @param {string} plaintext
 * @returns {Array<string>} Array of ready digraphs
 */
function preprocessPlaintext(plaintext) {
  let cleanedText = plaintext.toUpperCase().replace(/[^A-Z]/g, "");

  // Rule 1: Replace 'J' with 'I'
  cleanedText = cleanedText.replace(/J/g, "I");

  let processedText = "";

  // Rule 2 & 3: Insert filler 'X' for doubles
  for (let i = 0; i < cleanedText.length; i++) {
    processedText += cleanedText[i];

    if (i + 1 < cleanedText.length && cleanedText[i] === cleanedText[i + 1]) {
      processedText += "X";
    }
  }

  // Rule 4: If the final length is odd, append 'X'
  if (processedText.length % 2 !== 0) {
    processedText += "X";
  }

  // Step 3: Divide into digraphs
  const digraphs = [];
  for (let i = 0; i < processedText.length; i += 2) {
    digraphs.push(processedText.substring(i, i + 2));
  }

  return digraphs;
}

// Demo
const keyword = "PlayfairExample";
const plaintext = "Hide the gold in the tree stump";

// 1. Key Matrix Generation
const keyMatrix = createKeyMatrix(keyword);
console.log("--- Key Matrix (5x5) ---");
keyMatrix.forEach((row) => console.log(row.join(" ")));

// 2. Plaintext Preprocessing
const digraphs = preprocessPlaintext(plaintext);
console.log("\n--- Processed Digraphs ---");
console.log(digraphs.join(" "));
