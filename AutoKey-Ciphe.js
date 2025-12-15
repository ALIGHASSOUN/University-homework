const ALPHABET_SIZE = 26;

// 1. Helper function: Calculate Modular Multiplicative Inverse (using Extended Euclidean Algorithm idea)
// This function finds K_inv such that (K * K_inv) mod 26 = 1
function modInverse(k) {
  k = k % ALPHABET_SIZE;
  for (let k_inv = 1; k_inv < ALPHABET_SIZE; k_inv++) {
    if ((k * k_inv) % ALPHABET_SIZE === 1) {
      return k_inv;
    }
  }
  return -1; // Should only happen if K is not coprime to 26
}

// 2. Encryption function
function encrypt(plaintext, key) {
  if (modInverse(key) === -1) {
    console.error(
      `Error: Key ${key} is invalid for Multiplicative Cipher (GCD(Key, 26) != 1).`
    );
    return "INVALID KEY";
  }

  let ciphertext = "";
  const k = key % ALPHABET_SIZE;
  const upperPlaintext = plaintext.toUpperCase();

  for (let i = 0; i < upperPlaintext.length; i++) {
    const char = upperPlaintext[i];

    if (char >= "A" && char <= "Z") {
      const p_index = char.charCodeAt(0) - "A".charCodeAt(0);

      // C = (P * K) mod 26
      const c_index = (p_index * k) % ALPHABET_SIZE;

      const c = String.fromCharCode(c_index + "A".charCodeAt(0));
      ciphertext += c;
    } else {
      ciphertext += char;
    }
  }
  return ciphertext;
}

// 3. Decryption function
function decrypt(ciphertext, key) {
  const k_inv = modInverse(key);

  if (k_inv === -1) {
    console.error(
      `Error: Key ${key} is invalid for Multiplicative Cipher (GCD(Key, 26) != 1).`
    );
    return "INVALID KEY";
  }

  let plaintext = "";
  const upperCiphertext = ciphertext.toUpperCase();

  for (let i = 0; i < upperCiphertext.length; i++) {
    const char = upperCiphertext[i];

    if (char >= "A" && char <= "Z") {
      const c_index = char.charCodeAt(0) - "A".charCodeAt(0);

      // P = (C * K_inv) mod 26
      const p_index = (c_index * k_inv) % ALPHABET_SIZE;

      const p = String.fromCharCode(p_index + "A".charCodeAt(0));
      plaintext += p;
    } else {
      plaintext += char;
    }
  }
  return plaintext;
}

// 4. Brute-Force Attack function
// Tries only valid keys (coprime to 26)
function bruteForceAttack(ciphertext) {
  const validKeys = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25];
  console.log("\n--- Starting Brute-Force Attack (Multiplicative Cipher) ---");
  console.log("Ciphertext: " + ciphertext);
  console.log("Trying only 12 valid keys: " + validKeys.join(", "));
  console.log("---------------------------------------------------------");

  const upperCiphertext = ciphertext.toUpperCase();

  for (const k of validKeys) {
    const potentialPlaintext = decrypt(upperCiphertext, k);
    // Avoid displaying error messages in the brute force output
    if (potentialPlaintext !== "INVALID KEY") {
      console.log(`Key K=${k}: Result = ${potentialPlaintext}`);
    }
  }

  console.log("---------------------------------------------------------");
  console.log("Analysis required to identify the meaningful plaintext.");
}

// Demo
const plaintext = "CRYPTOGRAPHY IS THE STUDY OF SECURE COMMUNICATION";
const key = 11; // 11 is a valid key (coprime to 26)

console.log("Original Plaintext: " + plaintext);
console.log("Used Key: K=" + key);

// Encrypt
const encryptedText = encrypt(plaintext, key);
console.log("Ciphertext:  " + encryptedText);

// Decrypt
const decryptedText = decrypt(encryptedText, key);
console.log("Decrypted Text: " + decryptedText);

// Brute-Force
bruteForceAttack(encryptedText);
