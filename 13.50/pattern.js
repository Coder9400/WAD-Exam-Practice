let a;
for (let i = 1; i <= 6; i++) {
    if (i % 2 == 0)
        a = 0;
    else
        a = 1;
    let str = "";
    let arr = [];
    for (let j = 1; j <= i; j++) {
        arr.push(a);
        if (a == 1)
            a = 0;
        else
            a = 1;
    }
    for (let k = 0; k < arr.length; k++) {
        str += arr[k];
        str += " ";
    }
    console.log(str);
    arr.splice(0, arr.length);
}