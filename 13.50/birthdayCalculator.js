let day, month;
day = Number(prompt("enter the day : "));
month = Number(prompt("Enter the month : "));

let currentDate = new Date();
let currentYEar = currentDate.getFullYear();

let bday = new Date(currentYEar, month - 1, day);

if (bday < currentDate)
    bday.setFullYear(currentYEar + 1);

let dt = bday - currentDate;
let ans = Math.ceil(dt / (1000 * 60 * 60 * 24));
console.log("Days Left : ", ans);