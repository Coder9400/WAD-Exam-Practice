let num = (prompt("Enter the number : "));
let flag = true;
for (let i = 0, j = num.length - 1; i <= j; i++, j--) {
    if (num[i] != num[j]) {
        flag = false;
        break;
    }
}
if (flag == true)
    console.log("Armstrong Number");
else
    console.log("Not Armstrong Number");