export const guide = '/blog/how-to-encrypt-and-decrypt-ten-ciphers';
export const lessons = [
  {
    id: 'caesar',
    title: 'Caesar',
    text: 'Move every letter the same number of places around the alphabet. After Z, start again at A.',
    message: 'XYZ',
    cipher: 'ABC',
    forward:
      'Use 3 as the last digit. From X, count Y, Z, A. That makes X become A. Y moves to B and Z moves to C.',
    reverse:
      'Move back three places from each letter of ABC. Counting back from A gives Z, Y, X. The result is XYZ.',
  },
  {
    id: 'rot13',
    title: 'ROT-13',
    text: 'Move halfway around the 26-letter alphabet. Two trips of 13 places bring you back to the start, so the same action works both ways.',
    message: 'HELLO',
    cipher: 'URYYB',
    forward:
      'Pair A with N, B with O and so on. H pairs with U, E with R, both Ls with Y, and O with B. Your roll number has no effect here.',
    reverse:
      'Apply the same pairs to URYYB. U becomes H and R becomes E. The last three letters give LLO.',
  },
  {
    id: 'shift',
    title: 'Shift',
    text: 'A shift adds one number to every letter. CipherLab uses the same forward shift for Caesar, so their answers should match for the same input.',
    message: 'CAT',
    roll: '5',
    cipher: 'HFY',
    forward:
      'Use 5. With A worth 0, CAT is 2, 0, 19. Add 5 to each number to get 7, 5, 24. These spell HFY.',
    reverse:
      'Subtract 5 from each number to recover CAT. If subtraction goes below zero, add 26. A shift of zero leaves every letter unchanged.',
  },
  {
    id: 'rail-fence',
    title: 'Rail fence',
    text: 'Write letters in a zigzag across rows called rails. The letters stay the same, but reading a row at a time changes their order.',
    message: 'HELLO',
    cipher: 'HOELL',
    forward:
      'Use three rails. Write H, E, L, L, O on rails 1, 2, 3, 2, 1. Read the top row HO, the middle row EL and the bottom row L.',
    reverse:
      'Draw five empty zigzag positions first. The row sizes are 2, 2 and 1. Fill them with HO, EL and L, then follow the zigzag to read HELLO. Fewer than two rails cannot make a zigzag.',
  },
  {
    id: 'columnar',
    title: 'Columnar',
    text: 'The keyword gives each column a label. Write across rows, then read down the columns in alphabetical label order. Equal labels keep their left-to-right order.',
    message: 'MEETME',
    key: 'CAB',
    cipher: 'EMEEMT',
    forward:
      'Write CAB above three columns. Write M E E in the first row and T M E below. Read A first for EM, then B for EE, then C for MT.',
    reverse:
      'Split EMEEMT into EM, EE and MT. Put these back under A, B and C. Reading the two rows under CAB gives MEETME. For a short last row, only the leftmost columns get the extra letters. Leave spare cells empty.',
  },
  {
    id: 'vigenere',
    title: 'Vigenère',
    text: 'Each key letter gives a different shift. Repeat the key until there is one key letter under every message letter.',
    message: 'ATTACKATDAWN',
    key: 'LEMON',
    cipher: 'LXFOPVEFRNHR',
    forward:
      'Write LEMONLEMONLE under ATTACKATDAWN. A plus L gives 0 + 11 = 11, or L. T plus E gives 19 + 4 = 23, or X. T plus M gives 31. Subtract 26 to get 5, or F.',
    reverse:
      'Subtract the same key values. L minus L gives A, X minus E gives T, and F minus M gives −7. Add 26 to recover 19, or T. Continue to recover ATTACKATDAWN.',
  },
  {
    id: 'xor',
    title: 'XOR',
    text: 'XOR compares two strings of bits. Matching bits give 0 and different bits give 1. Here each letter uses its ASCII byte, displayed as two hexadecimal digits.',
    message: 'CAT',
    cipher: '07 0E 13',
    forward:
      'Use DOG. C is 43 in hexadecimal and D is 44. In binary, compare 01000011 with 01000100. Only the final three bits differ, giving 00000111 or 07. A with O gives 0E and T with G gives 13.',
    reverse:
      'Apply XOR to each byte with the same key byte. 07 XOR 44 gives 43, the code for C. The other two give A and T. Keep the leading zero in each two-digit group.',
  },
  {
    id: 'vernam',
    title: 'Vernam',
    text: 'This classroom version uses XOR on five-bit letter numbers. A is 00000 and Z is 11001. Repeating a surname makes the exercise reproducible. A secure one-time pad requires fresh, secret, random bits for the whole message.',
    message: 'CAT',
    cipher: '00001 01110 10101',
    forward:
      'Use DOG. C is 2 (00010) and D is 3 (00011). Only the last bit differs, giving 00001. A with O gives 01110 and T with G gives 10101.',
    reverse:
      'XOR 00001 with 00011 to get 00010, or C. Repeat with O and G to recover A and T. Keep all five bits in every group.',
  },
  {
    id: 'book',
    title: 'Book',
    text: 'Replace a letter with its address in a shared text. CipherLab puts your key before the passage, removes spaces and punctuation, and counts letters from 1. It uses the first occurrence of each letter.',
    message: 'CAT',
    book: 'CAT',
    cipher: '4 5 6',
    forward:
      'Enter DOG as the text key and CAT as the passage. The shared text is DOGCAT. D is at 1, O at 2 and G at 3. C, A and T occupy positions 4, 5 and 6.',
    reverse:
      'Look up 4, 5 and 6 in DOGCAT to read CAT. Both people need exactly the same keyed passage. If a letter is missing, extend the passage before encrypting.',
  },
  {
    id: 'running-key',
    title: 'Running key',
    text: 'Use the same addition as Vigenère, but continue into a passage when the keyword ends. The letters of the passage supply the next shifts.',
    message: 'CATS',
    book: 'THE SUN',
    cipher: 'FOZL',
    forward:
      'Use DOG followed by THE SUN. The first four key letters are DOGT. Add 3, 14, 6 and 19 to 2, 0, 19 and 18. The totals are 5, 14, 25 and 37. Wrap 37 to 11 to read FOZL.',
    reverse:
      'Subtract DOGT from FOZL. For the last letter, 11 − 19 = −8. Add 26 to get 18, or S. The complete message is CATS. Extend the passage if you run out of letters.',
  },
];
