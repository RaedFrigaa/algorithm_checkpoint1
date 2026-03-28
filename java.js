let length = 0, words = 1, vowels = 0;


let sentence = prompt("Enter a sentence ending with a period:");


for (let ch of sentence) {
    length++;
    if (ch === ' ') words++;
    if ('aeiouAEIOU'.includes(ch)) vowels++;
}


console.log("Length:", length);
console.log("Words:", words);
console.log("Vowels:", vowels);