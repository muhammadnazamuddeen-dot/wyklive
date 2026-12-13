import { lessons, guide } from '../tools/cipherlab/lessons';

export const cipherGuide = {
  title: 'How to encrypt and decrypt by hand with 10 ciphers',
  slug: guide.split('/').pop(),
  published: '2026-12-13',
  category: 'Tools',
  thumbnail: '/journal/cipher-guide.svg',
  excerpt:
    'Why does CAT turn into HFY in one cipher and 4 5 6 in another? Try ten worked examples, then reverse each one to check your answer.',
  body: [
    '<p>Write CAT on paper. You can hide it by changing the letters, moving them around or writing down where they appear in a book. These are three different ways to make <strong>ciphertext</strong>. Your original message is the <strong>plaintext</strong>. The <strong>key</strong> tells you exactly how to make the change and undo it.</p>',
    '<h2>Set up your paper</h2><p>Write the alphabet in one row and the numbers 0 through 25 below it. A is 0, B is 1 and Z is 25. When a sum reaches 26, subtract 26. When a difference is negative, add 26. This is what “mod 26” means in the workbook.</p>',
    '<p>For a name assignment, use your complete name as the message, the last digit of your roll number as the number key and your surname as the text key. CipherLab keeps uppercase English letters only. Check the preview before you begin. Each example link opens the matching exercise with its own values.</p>',
    '<h2>Choose a method</h2><p>' +
      lessons
        .map((l) => '<a href="#' + l.id + '">' + l.title + '</a>')
        .join(' · ') +
      '</p>',
    ...lessons.map(
      (l, i) =>
        `<h2 id="${l.id}">${i + 1}. ${l.title}</h2><p>${l.text}</p><p><strong>${l.message} → ${l.cipher}</strong></p><p><strong>Encrypt.</strong> ${l.forward}</p><p><strong>Decrypt.</strong> ${l.reverse}</p><p><a href="/tool?lesson=${l.id}">Try this ${l.title} example in CipherLab →</a></p>`,
    ),
    '<h2>Check your work</h2><p>Try ZOO with a shift of 2 before looking at the answer. Z wraps to B, and each O becomes Q. Subtract 2 from BQQ to check that you get ZOO. If your answer differs, check your starting number, key alignment and reading order first.</p>',
    '<p>These methods teach how ciphers work. A correct round trip tells you that you reversed the calculation. It does not make the message safe for passwords, financial details or private conversations.</p>',
  ],
};
