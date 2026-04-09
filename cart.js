let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartContainer");
const totalPriceEl = document.getElementById("totalPrice");

// Render Cart
function renderCart() {
    container.innerHTML = "";

    if(cart.length === 0){
        container.innerHTML = "<h3 style='text-align:center'>Cart is empty 😢</h3>";
        totalPriceEl.innerText = 0;
        return;
    }

    cart.forEach((item, index) => {

        let div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.margin = "10px";
        div.style.padding = "10px";
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";

        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
            </div>

            <div>
                <button onclick="decreaseQty(${index})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increaseQty(${index})">+</button>
            </div>

            <div>
                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;

        container.appendChild(div);
    });

    updateTotal();
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Increase
function increaseQty(index){
    cart[index].quantity++;
    renderCart();
}

// Decrease
function decreaseQty(index){
    if(cart[index].quantity > 1){
        cart[index].quantity--;
    } else {
        cart.splice(index,1);
    }
    renderCart();
}

// Remove
function removeItem(index){
    cart.splice(index,1);
    renderCart();
}

// Total
function updateTotal(){
    let total = cart.reduce((sum,item)=> sum + item.price * item.quantity,0);
    totalPriceEl.innerText = total;
}

// Clear Cart
function clearCart(){
    cart = [];
    renderCart();
}

// Initial Load
renderCart();

div.classList.add("cartItem");

div.innerHTML = `
    <div>
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
    </div>

    <div class="qtyBox">
        <button onclick="decreaseQty(${index})">-</button>
        <span>${item.quantity}</span>
        <button onclick="increaseQty(${index})">+</button>
    </div>

    <div>
        <button class="removeBtn" onclick="removeItem(${index})">❌</button>
    </div>
`;