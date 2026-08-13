let inp = document.querySelector('input');
let p = document.querySelector('p');
let btn = document.querySelector('button');

btn.addEventListener("click", () => {
    let n = inp.value;
    let i = 1;
    let str = "";
    while (n != 0) {
        if (i % 2 != 0) {
            str += i;
            str += " ";
            n--;
        }
        i++;
    }
    p.innerText = str;
});