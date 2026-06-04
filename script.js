// =========================
// MYEGO WAR SIMULATOR FINAL
// =========================

let selectedVariant = null;
let selectedPayment = false;

let warStarted = false;
let stock = 10000;

let stockInterval = null;
let countdownInterval = null;

let startTime = 0;

// =========================
// ELEMENT
// =========================

const buyBtn =
document.getElementById("buyBtn");

const checkoutBtn =
document.getElementById("checkoutBtn");

const checkoutSection =
document.getElementById("checkoutSection");

const stockCounter =
document.getElementById("stockCounter");

const countdown =
document.getElementById("countdown");

const variants =
document.querySelectorAll(".variant-btn");

const payments =
document.querySelectorAll(".payment-item");

const bcaPayment =
document.getElementById("bcaPayment");

const failOverlay =
document.getElementById("failOverlay");

const retryBtn =
document.getElementById("retryBtn");

const successOverlay =
document.getElementById("successOverlay");

const successBtn =
document.getElementById("successBtn");

const successText =
document.getElementById("successText");

// =========================
// VARIANT
// =========================

variants.forEach(btn=>{

btn.addEventListener("click",()=>{

variants.forEach(v=>{

v.classList.remove("active");

});

btn.classList.add("active");

selectedVariant =
btn.dataset.variant;

});

});

// =========================
// PAYMENT
// =========================

payments.forEach(payment=>{

payment.addEventListener("click",()=>{

payments.forEach(p=>{

p.classList.remove("selected");

});

payment.classList.add("selected");

if(payment.id === "bcaPayment"){

selectedPayment = true;

if(warStarted){

checkoutBtn.disabled = false;

}

}else{

selectedPayment = false;

checkoutBtn.disabled = true;

}

});

});

// =========================
// BUY NOW
// =========================

buyBtn.addEventListener("click",()=>{

if(!selectedVariant){

alert(
"Pilih varian terlebih dahulu!"
);

return;

}

checkoutSection.style.display =
"block";

checkoutSection.scrollIntoView({

behavior:"smooth"

});

// reset

checkoutBtn.disabled = true;

warStarted = false;

let seconds = 2;

countdown.innerText =
"00:02";

clearInterval(
countdownInterval
);

countdownInterval =
setInterval(()=>{

seconds--;

countdown.innerText =
"00:0" + seconds;

if(seconds <= 0){

clearInterval(
countdownInterval
);

countdown.innerText =
"WAR!";

startWar();

}

},1000);

});

// =========================
// START WAR
// =========================

function startWar(){

warStarted = true;

startTime = Date.now();

if(selectedPayment){

checkoutBtn.disabled = false;

}

stock = 10000;

stockCounter.innerText =
stock.toLocaleString();

const duration = 1000;

// 1 DETIK HABIS

const tick = 20;

const totalTicks =
duration / tick;

const decrease =
Math.ceil(
10000 / totalTicks
);

clearInterval(stockInterval);

stockInterval =
setInterval(()=>{

stock -= decrease;

if(stock < 0){

stock = 0;

}

stockCounter.innerText =
stock.toLocaleString();

if(stock <= 0){

clearInterval(
stockInterval
);

}

},tick);

}

// =========================
// CHECKOUT
// =========================

checkoutBtn.addEventListener("click",()=>{

if(!warStarted){

return;

}

if(!selectedPayment){

alert(
"Pilih Virtual Account BCA!"
);

return;

}

const reaction =
(Date.now() - startTime)
/1000;

const rank =
Math.floor(
Math.random()*1000
)+1;

clearInterval(
stockInterval
);

// =========================
// SUCCESS
// =========================

if(

reaction <= 1
&&
stock > 0

){

successOverlay.style.display =
"flex";

successText.innerHTML =

`
Varian:
<b>${selectedVariant}</b>

<br><br>

Waktu:
<b>${reaction.toFixed(3)} Detik</b>

<br><br>

Ranking:
<b>#${rank}</b>

<br><br>

Sisa Stock:
<b>${stock.toLocaleString()}</b>
`;

createConfetti();

}

// =========================
// FAILED
// =========================

else{

failOverlay.style.display =
"flex";

}

});

// =========================
// RETRY
// =========================

retryBtn.addEventListener("click",()=>{

location.reload();

});

successBtn.addEventListener("click",()=>{

location.reload();

});

// =========================
// CONFETTI
// =========================

function createConfetti(){

const container =
document.getElementById(
"confettiContainer"
);

for(let i=0;i<100;i++){

const confetti =
document.createElement("div");

confetti.style.position =
"fixed";

confetti.style.width =
"8px";

confetti.style.height =
"8px";

confetti.style.borderRadius =
"50%";

confetti.style.background =
Math.random() > .5
?
"#00ff99"
:
"#ff2d55";

confetti.style.left =
Math.random()*100+"vw";

confetti.style.top =
"-20px";

confetti.style.zIndex =
"999999";

confetti.style.pointerEvents =
"none";

confetti.style.transition =
`all ${
Math.random()*2+2
}s linear`;

container.appendChild(
confetti
);

setTimeout(()=>{

confetti.style.transform =
`translateY(
${window.innerHeight+200}px
)
rotate(
${Math.random()*720}deg
)`;

confetti.style.opacity =
"0";

},50);

setTimeout(()=>{

confetti.remove();

},4000);

}

}

// =========================
// FLASH SALE ANIMATION
// =========================

setInterval(()=>{

const flash =
document.querySelector(
".flash-sale"
);

if(!flash) return;

flash.style.transform =
"scale(1.08)";

setTimeout(()=>{

flash.style.transform =
"scale(1)";

},250);

},2000);

// =========================
// LOADED
// =========================

console.log(
"🔥 MYEGO WAR SIMULATOR FINAL LOADED"
);