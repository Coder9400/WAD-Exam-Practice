let string = "Pratham Soni";

let countVowel = 0;

for (let i of string) {
    if (i == 'a' || i == 'e' || i == 'o' || i == 'u' || i == 'i' || i == 'A' || i == 'E' || i == 'O' || i == 'U' || i == 'I')
        countVowel++;
}

console.log("Total Vowles : ", countVowel);