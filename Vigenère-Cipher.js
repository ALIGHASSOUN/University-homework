const ALPHABET_SIZE = 26;
const A_CODE = "A".charCodeAt(0);

// Helper function to prepare text and key: uppercase, remove non-alphabetic chars
function prepareText(text) {
  return text.toUpperCase().replace(/[^A-Z]/g, "");
}

// 1. Encryption function (Vigenère)
function encrypt(plaintext, keyword) {
  const P = prepareText(plaintext);
  const K_raw = prepareText(keyword);

  if (P.length === 0 || K_raw.length === 0) return P;

  let ciphertext = "";

  for (let i = 0; i < P.length; i++) {
    // Get the index of the plaintext char P_i
    const P_i = P.charCodeAt(i) - A_CODE;

    // Determine the key character K_i by looping through the keyword
    const K_char = K_raw[i % K_raw.length];
    const K_i = K_char.charCodeAt(0) - A_CODE;

    // Encryption: C_i = (P_i + K_i) mod 26
    const C_i = (P_i + K_i) % ALPHABET_SIZE;

    ciphertext += String.fromCharCode(C_i + A_CODE);
  }
  return ciphertext;
}

// 2. Decryption function (Vigenère)
function decrypt(ciphertext, keyword) {
  const C = prepareText(ciphertext);
  const K_raw = prepareText(keyword);

  if (C.length === 0 || K_raw.length === 0) return C;

  let plaintext = "";

  for (let i = 0; i < C.length; i++) {
    // Get the index of the ciphertext char C_i
    const C_i = C.charCodeAt(i) - A_CODE;

    // Determine the key character K_i
    const K_char = K_raw[i % K_raw.length];
    const K_i = K_char.charCodeAt(0) - A_CODE;

    // Decryption: P_i = (C_i - K_i) mod 26
    // Use JavaScript adjustment for negative modulo result: (a % n + n) % n
    let P_i = (C_i - K_i) % ALPHABET_SIZE;
    if (P_i < 0) P_i += ALPHABET_SIZE;

    plaintext += String.fromCharCode(P_i + A_CODE);
  }
  return plaintext;
}

// Demo
const plaintext = "INFORMATIONSECURITYISTHESTUDYOFSECURECOMMUNICATION";
const keyword = "CIPHER";

console.log("Original Plaintext: " + plaintext);
console.log("Used Keyword: " + keyword);

// Encrypt
const encryptedText = encrypt(plaintext, keyword);
console.log("Ciphertext:  " + encryptedText); // Example: KVMXBMVGVQYYTIBYYLXXJMVFSSQEYUXYJMNV

// Decrypt
const decryptedText = decrypt(encryptedText, keyword);
console.log("Decrypted Text: " + decryptedText); // Should match Original Plaintext
