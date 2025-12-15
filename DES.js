// --- DES Constants (For logic demonstration only) ---
// PC-1: Permuted Choice 1 - Converts 64-bit key to 56-bit key (drops parity bits)
// We will represent this as a simple selection/reduction logic, NOT the full PC-1 box.
// Full PC-1 is an array of 56 indices (1-64).

// Shift table: Defines the number of left shifts for each round (16 rounds total)
const SHIFT_SCHEDULE = [
  1,
  1,
  2,
  2,
  2,
  2,
  2,
  2, // Shifts for rounds 1-8
  1,
  2,
  2,
  2,
  2,
  2,
  2,
  1, // Shifts for rounds 9-16
];

// --- Helper Functions ---

/**
 * Converts a hex string (e.g., '133457799BBCDFF1') to a binary string (64 bits).
 * @param {string} hex - 16 character hex string.
 * @returns {string} 64-bit binary string.
 */
function hexToBinary(hex) {
  return hex
    .split("")
    .map((char) => {
      // Convert hex char to 4-bit binary string, padding with leading zeros
      return parseInt(char, 16).toString(2).padStart(4, "0");
    })
    .join("");
}

/**
 * Simulates the effect of PC-1 (Permuted Choice 1) by reducing the key size.
 * In real DES, this also permutes bits. Here, we just select 56 bits.
 * @param {string} binaryKey - 64-bit binary key.
 * @returns {string} 56-bit binary key.
 */
function simulatePC1(binaryKey) {
  // DES drops the parity bits (bits 8, 16, 24, 32, 40, 48, 56, 64).
  // For simplicity, we just take the first 56 bits here, illustrating the size reduction.
  // NOTE: This does NOT perform the actual PC-1 permutation.
  const reducedKey = binaryKey.slice(0, 56);
  return reducedKey;
}

/**
 * Performs a left circular shift on a binary string.
 * @param {string} halfKey - 28-bit binary string.
 * @param {number} shifts - Number of positions to shift.
 * @returns {string} Shifted binary string.
 */
function leftCircularShift(halfKey, shifts) {
  const len = halfKey.length;
  shifts = shifts % len; // Ensure shifts is within bounds
  // Cut the first 'shifts' bits and append them to the end
  const shiftedKey = halfKey.substring(shifts) + halfKey.substring(0, shifts);
  return shiftedKey;
}

// 3. Subkey Generation Main Logic
/**
 * Generates the 16 subkeys (before PC-2 compression).
 * @param {string} keyHex - The 64-bit key in hex format.
 * @returns {Array<string>} Array of 16 concatenated C_i + D_i (56-bit strings).
 */
function generateSubkeys(keyHex) {
  let subkeys_56bit = [];

  // Step 1: Initial Key Preparation (64-bit -> 56-bit)
  const binaryKey64 = hexToBinary(keyHex);
  let key56 = simulatePC1(binaryKey64); // Simulate PC-1

  // Step 2: Split 56-bit key into C0 and D0
  const halfLen = 28;
  let C = key56.substring(0, halfLen); // Left half
  let D = key56.substring(halfLen); // Right half

  console.log(`Initial C0 (28 bits): ${C}`);
  console.log(`Initial D0 (28 bits): ${D}`);
  console.log(`-------------------------------------------`);

  // Step 3: 16 Rounds of Shifts
  for (let round = 0; round < 16; round++) {
    const shifts = SHIFT_SCHEDULE[round];

    // Circular shift C and D independently
    C = leftCircularShift(C, shifts);
    D = leftCircularShift(D, shifts);

    // Concatenate C_i and D_i (This is the input for the PC-2 compression)
    const C_D_concat = C + D;

    subkeys_56bit.push(C_D_concat);

    console.log(`Round ${round + 1}: Shifts = ${shifts}`);
    console.log(`  C${round + 1}: ${C.slice(0, 4)}... (28 bits)`);
    console.log(`  D${round + 1}: ${D.slice(0, 4)}... (28 bits)`);
    // console.log(`  C${round + 1}D${round + 1} (56 bits): ${C_D_concat}`); // Uncomment to see full 56-bit key
  }

  // Step 4: The 56-bit key is then compressed via PC-2 to a 48-bit subkey (K_i) for the round.
  // This step is EXCLUDED as per the request (no compression P-boxes).

  return subkeys_56bit;
}

// Demo
const masterKey = "133457799BBCDFF1"; // Standard 64-bit DES key in hex

console.log(`Master Key (64-bit Hex): ${masterKey}`);

const allSubkeys_56bit = generateSubkeys(masterKey);

console.log(`\n-------------------------------------------`);
console.log(
  `Subkeys generated (56-bit input to PC-2): ${allSubkeys_56bit.length}`
);
console.log(`Example K1 (56-bit): ${allSubkeys_56bit[0].slice(0, 10)}...`);
console.log(`Example K16 (56-bit): ${allSubkeys_56bit[15].slice(0, 10)}...`);
