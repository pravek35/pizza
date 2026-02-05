window.addEventListener("scroll", () => {
    let scroll = window.scrollY;
    document.querySelector(".pizza").style.transform = `rotate(${scroll/2}deg)`;
});
function openOrder() {
    document.getElementById("orderPopup").style.display = "flex";
}

function closeOrder() {
    document.getElementById("orderPopup").style.display = "none";
}
// CART SYSTEM
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;
    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

function updateCart() {
    let list = document.getElementById("cart-items");
    list.innerHTML = "";

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${item.name} - ₹${item.price} 
            <button onclick="removeItem(${index})">❌</button>`;
        list.appendChild(li);
    });

    document.getElementById("cart-total").innerText = total;
}

function openCart() {
    document.getElementById("cartPopup").style.display = "flex";
}

function closeCart() {
    document.getElementById("cartPopup").style.display = "none";
}
function removeItem(index) {
    total -= cart[index].price;  // subtract price
    cart.splice(index, 1);       // remove item from array
    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}
