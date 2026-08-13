let a, b, c;
a = Number(prompt("Enter the first number : "));
b = Number(prompt("Enter the second number : "));
c = Number(prompt("Enter the third number : "));

function min(x, y, z) {
    if (x <= y && x <= z) {
        return x;
    } else if (y <= z) {
        return y;
    }
    return z;
}

console.log(min(a, b, c));