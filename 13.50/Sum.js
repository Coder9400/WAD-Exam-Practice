let n1 = document.querySelector("#i1");
let n2 = document.querySelector("#i2");
let btn = document.querySelector('#btn');
let n3 = document.querySelector("#sum");
let s = 0;
btn.addEventListener("click", () => {
    n3.innerText = (Number(n1.value)) + (Number(n2.value));
});