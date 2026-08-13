let str = prompt("Enter the string : ");
str = str.toLowerCase();
let f = true;
for (let i = 0, j = str.length - 1; i <= j; i++, j--) {
    if (str[i] != str[j]) {
        console.log("Not Palindrome");
        f = false;
        break;
    }
}
if (f == true)
    console.log("Palindrome");