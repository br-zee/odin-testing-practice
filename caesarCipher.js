const alphabet = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
];


export function caesarCipher(str, shiftFactor) {
    let encrypted = '';
    let charToAdd = '';

    for (const ch of str) {
        if (alphabet.includes(ch) || alphabet.includes(ch.toLowerCase())) {
            const char = ch.toLowerCase();
            let isUpperCase = ch === ch.toUpperCase();
            let shiftedIndex = alphabet.indexOf(char) + shiftFactor;
            if (shiftedIndex > alphabet.length - 1) {
                shiftedIndex = shiftedIndex % alphabet.length;
            }
            charToAdd = isUpperCase ? alphabet[shiftedIndex].toUpperCase() : alphabet[shiftedIndex];
        } else {
            charToAdd = ch;
        }
        encrypted += charToAdd;
    }

    return encrypted;
}