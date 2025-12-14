const dayEle = document.getElementById("day");
const hourEle = document.getElementById("hour");
const minuteEle = document.getElementById("minute");
const secondEle = document.getElementById("second");

const newYearCount = new Date("Jan 1, 2026 00:00:00").getTime()

updateCountdown()
function updateCountdown() {
    const now = new Date().getTime()
    const gap = newYearCount - now 
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap/day);
    const h = Math.floor((gap%day)/hour);
    const m = Math.floor((gap%hour)/minute);
    const s = Math.floor((gap%minute)/second);
    
    dayEle.innerText = d;
    hourEle.innerText = h; 
    minuteEle.innerText =m;
    secondEle.innerText = s;
    setTimeout(updateCountdown, 1000);
}