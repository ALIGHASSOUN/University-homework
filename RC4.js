const N = 256; // RC4 state array size

// Helper function for swapping elements in array S
function swap(S, i, j) {
  [S[i], S[j]] = [S[j], S[i]];
}

// 1. Key-Scheduling Algorithm (KSA)
/**
 * Initializes the state array S based on the key.
 * @param {string} keyString - The secret key as a string.
 * @returns {Array<number>} The initialized state array S.
 */
function KSA(keyString) {
  let S = Array(N)
    .fill(0)
    .map((_, i) => i);
  let key = keyString.split("").map((c) => c.charCodeAt(0));
  let keyLen = key.length;
  let j = 0;

  for (let i = 0; i < N; i++) {
    // j = (j + S[i] + Key[i mod keyLen]) mod N
    j = (j + S[i] + key[i % keyLen]) % N;
    swap(S, i, j);
  }
  return S;
}

// 2. Pseudo-Random Generation Algorithm (PRGA)
/**
 * Generates the keystream sequence of a specified length.
 * @param {Array<number>} S - The initialized state array from KSA.
 * @param {number} length - The required length of the keystream.
 * @returns {Array<number>} The keystream (sequence of bytes).
 */
function PRGA(S, length) {
  let keystream = [];
  let i = 0;
  let j = 0;

  for (let k = 0; k < length; k++) {
    i = (i + 1) % N;
    j = (j + S[i]) % N;
    swap(S, i, j);

    // Z = S[(S[i] + S[j]) mod N]
    let t = (S[i] + S[j]) % N;
    let Z = S[t];

    keystream.push(Z);
  }
  return keystream;
}

// 3. Simple Binary Derivative Test (Testing the first derivative)
/**
 * Tests the first derivative of the keystream.
 * The test looks for non-random patterns in the difference between successive elements.
 * @param {Array<number>} keystream - The sequence of bytes.
 * @returns {number} The count of non-zero first differences.
 */
function binaryDerivativeTest(keystream) {
  let nonZeroDifferences = 0;
  for (let i = 0; i < keystream.length - 1; i++) {
    // Calculate the difference (XOR for binary streams, but here we use arithmetic for simplicity)
    // In cryptography, this often checks (Keystream[i] XOR Keystream[i+1]) properties.
    let derivative = Math.abs(keystream[i] - keystream[i + 1]);
    if (derivative !== 0) {
      nonZeroDifferences++;
    }
  }
  // Result is often compared to expected randomness for PASS/FAIL.
  return nonZeroDifferences;
}

// 4. Simple Change Point Test (Testing uniformity of small block averages)
/**
 * Tests for sudden shifts or non-uniformity in the sequence statistics.
 * This example checks the variance of the average of small blocks.
 * @param {Array<number>} keystream - The sequence of bytes.
 * @param {number} blockSize - Size of the block for averaging.
 * @returns {Array<number>} Array of block averages.
 */
function changePointTest(keystream, blockSize = 50) {
  let blockAverages = [];
  for (let i = 0; i < keystream.length; i += blockSize) {
    let block = keystream.slice(i, i + blockSize);
    if (block.length > 0) {
      let average = block.reduce((sum, val) => sum + val, 0) / block.length;
      blockAverages.push(average);
    }
  }
  // A stable PRNG should have block averages clustered closely (low variance).
  return blockAverages;
}

// Demo
const secretKey = "SecurityKey123";
const keystreamLength = 1000;

console.log(`--- RC4 Algorithm Demonstration ---`);
console.log(`Key: "${secretKey}"`);
console.log(`Keystream Length: ${keystreamLength} bytes`);

// 1. KSA
let S_initial = KSA(secretKey);

// 2. PRGA
let keystream = PRGA(S_initial, keystreamLength);
console.log(
  "\nKeystream Snippet (First 10 bytes): " + keystream.slice(0, 10).join(", ")
);
console.log("...");

// 3. Binary Derivative Test
let derivativeCount = binaryDerivativeTest(keystream);
let derivativeRatio = derivativeCount / (keystreamLength - 1);
console.log("\n--- Binary Derivative Test ---");
console.log(`Non-Zero Differences Count: ${derivativeCount}`);
console.log(`Ratio: ${derivativeRatio.toFixed(4)} (Closer to 1 is better)`);

// 4. Change Point Test
let blockAverages = changePointTest(keystream, 100);
console.log("\n--- Change Point Test (Block Averages) ---");
console.log("Block Size: 100 bytes");
console.log(
  "Averages per block: " + blockAverages.map((avg) => avg.toFixed(2)).join(", ")
);
