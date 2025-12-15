const ALPHABET_SIZE = 26;

function encrypt(plaintext, key) {
  let ciphertext = "";

  const k = key % ALPHABET_SIZE;

  const upperPlaintext = plaintext.toUpperCase();

  for (let i = 0; i < upperPlaintext.length; i++) {
    const char = upperPlaintext[i];

    if (char >= "A" && char <= "Z") {
      const p_index = char.charCodeAt(0) - "A".charCodeAt(0);

      const c_index = (p_index + k) % ALPHABET_SIZE;

      const c = String.fromCharCode(c_index + "A".charCodeAt(0));
      ciphertext += c;
    } else {
      ciphertext += char;
    }
  }
  return ciphertext;
}

function decrypt(ciphertext, key) {
  const decryptionKey = ALPHABET_SIZE - (key % ALPHABET_SIZE);

  return encrypt(ciphertext, decryptionKey);
}

function bruteForceAttack(ciphertext) {
  console.log("\n--- Starting Brute-Force Attack ---");
  console.log("Ciphertext: " + ciphertext);
  console.log("-----------------------------------");

  const upperCiphertext = ciphertext.toUpperCase();

  for (let k = 0; k < ALPHABET_SIZE; k++) {
    const potentialPlaintext = decrypt(upperCiphertext, k);
    console.log(`Key K=${k}: Result = ${potentialPlaintext}`);
  }

  console.log("-----------------------------------");
  console.log("Analysis required to identify the meaningful plaintext.");
}
const plaintext = "INFORMATION SECURITY IS FUN";
const key = 10;

console.log("Original Plaintext: " + plaintext);
console.log("Used Key: K=" + key);

const encryptedText = encrypt(plaintext, key);
console.log("Ciphertext:  " + encryptedText);

const decryptedText = decrypt(encryptedText, key);
console.log("Decrypted Text: " + decryptedText);

bruteForceAttack(encryptedText);
