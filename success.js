const order = JSON.parse(localStorage.getItem("lastOrder"));

const userName = document.getElementById("userName");
const orderItems = document.getElementById("orderItems");
const totalPrice = document.getElementById("totalPrice");

// Show user name
userName.innerText = `Thanks ${order.name}, your order is on the way! 🚀`;

// Show items
order.items.forEach(item => {
    let div = document.createElement("div");
    div.innerText = `${item.name} x${item.quantity} = ₹${item.price * item.quantity}`;
    orderItems.appendChild(div);
});

// Show total
totalPrice.innerText = order.total;

// =====================
// 🚚 FAKE DELIVERY TRACK
// =====================

const statusText = document.getElementById("statusText");
const progress = document.getElementById("progress");

let steps = [
    "Order Confirmed ✅",
    "Packed 📦",
    "Out for Delivery 🚚",
    "Delivered 🎉"
];

let i = 0;

function updateStatus(){
    if(i < steps.length){
        statusText.innerText = steps[i];
        progress.style.width = `${(i+1)*25}%`;
        i++;
    }
}

setInterval(updateStatus, 2000);


// =====================
// 🎉 CONFETTI EFFECT
// =====================

function createConfetti(){
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.background = `hsl(${Math.random()*360},100%,50%)`;
    confetti.style.top = "0";
    confetti.style.left = Math.random()*100 + "vw";
    confetti.style.opacity = 0.7;
    confetti.style.zIndex = 999;

    document.body.appendChild(confetti);

    let fall = setInterval(() => {
        confetti.style.top = parseInt(confetti.style.top) + 5 + "px";
        if(parseInt(confetti.style.top) > window.innerHeight){
            confetti.remove();
            clearInterval(fall);
        }
    }, 30);
}

// Burst effect
setInterval(createConfetti, 200);


// =====================
// HOME BUTTON
// =====================

function goHome(){
    window.location.href = "index.html";
}