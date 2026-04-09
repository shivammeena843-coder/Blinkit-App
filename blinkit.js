// =====================
// 🛒 CART SYSTEM
// =====================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBtn = document.querySelector(".headerBtn button:last-child span");
const addButtons = document.querySelectorAll(".btn-price-outer button");

// Update Cart UI
function updateCartUI() {
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBtn.innerText = `My Cart (${totalItems})`;

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add to Cart
addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {

        const product = btn.closest(".productItems");
        const name = product.querySelector("h3").innerText;
        const price = parseInt(product.querySelector("b").innerText.replace("₹", ""));

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCartUI();
        alert(`${name} added to cart`);
    });
});

// Initial load
updateCartUI();


// =====================
// 🔍 SEARCH FUNCTION
// =====================

const searchInput = document.querySelector(".searchBox input");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".productItems");

    products.forEach((item) => {
        const name = item.querySelector("h3").innerText.toLowerCase();

        if (name.includes(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});


// =====================
// 💰 TOTAL PRICE (OPTIONAL)
// =====================

function getTotalPrice() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}


// =====================
// 🧹 CLEAR CART (OPTIONAL)
// =====================

function clearCart() {
    cart = [];
    updateCartUI();
    alert("Cart cleared!");
}