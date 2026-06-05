console.log("script.js loaded ✅");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* GET CART */
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

/* ADD TO CART */
function addToCart(name, price, image) {

    cart.push({ name, price, image });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart ✅");
}

/* DISPLAY CART */
function displayCart() {

    let cart = getCart();
    let box = document.getElementById("cart-items");

    if (!box) return;

    let total = 0;
    box.innerHTML = "";

    if (cart.length === 0) {
        box.innerHTML = "<p>Cart is empty 🛒</p>";
    }

    cart.forEach(item => {

        let div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <img src="${item.image}">
            <div>
                <b>${item.name}</b><br>
                Ksh ${item.price}
            </div>
        `;

        box.appendChild(div);

        total += Number(item.price);
    });

    let totalEl = document.getElementById("total");
    if (totalEl) totalEl.textContent = total;
}

/* CART COUNT */
function updateCartCount() {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = cart.length;
}

/* CLEAR CART */
function clearCart() {

    let confirmClear = confirm("Clear all items from cart?");

    if (!confirmClear) return;

    localStorage.removeItem("cart");

    cart = [];

    displayCart();
    updateCartCount();

    let totalEl = document.getElementById("total");
    if (totalEl) totalEl.textContent = 0;

    alert("Cart cleared 🗑");
}

/* INIT */
displayCart();
updateCartCount();