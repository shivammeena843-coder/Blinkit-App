let cart = JSON.parse(localStorage.getItem("cart")) || [];

const totalEl = document.getElementById("total");

// Calculate total
function calculateTotal(){
    let total = cart.reduce((sum,item)=> sum + item.price * item.quantity,0);
    totalEl.innerText = total;
}

calculateTotal();

function placeOrder(){

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const payment = document.getElementById("payment").value;

    if(!name || !phone || !address){
        alert("Please fill all details!");
        return;
    }

    const order = {
        name,
        phone,
        address,
        payment,
        items: cart,
        total: cart.reduce((sum,item)=> sum + item.price * item.quantity,0),
        date: new Date().toLocaleString()
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));

    localStorage.removeItem("cart");

    alert("🎉 Order Placed Successfully!");

    window.location.href = "success.html";
}