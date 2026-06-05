console.log("order.js loaded ✅");

/* GET CART */
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

/* GO TO PAYMENT */
function goToPayment() {

    let cart = getCart();

    if (cart.length === 0) {
        alert("Cart is empty ❌");
        return;
    }

    let name = document.getElementById("customer-name")?.value;
    let phone = document.getElementById("customer-phone")?.value;
    let location = document.getElementById("delivery-location")?.value;

    if (!name || !phone || !location) {
        alert("Fill all customer details ❌");
        return;
    }

    localStorage.setItem("customer", JSON.stringify({
        name, phone, location
    }));

    window.location.href = "payment.html";
}

/* PAY ON DELIVERY */
function payOnDelivery() {

    let cart = getCart();

    if (cart.length === 0) {
        alert("Cart is empty ❌");
        return;
    }

    let name = document.getElementById("customer-name")?.value;
    let phone = document.getElementById("customer-phone")?.value;
    let location = document.getElementById("delivery-location")?.value;

    if (!name || !phone || !location) {
        alert("Fill all customer details ❌");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        customer: { name, phone, location },
        items: cart,
        total: cart.reduce((a, b) => a + Number(b.price), 0),
        method: "Pay On Delivery",
        date: new Date().toLocaleString()
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order placed successfully 🚚");

    window.location.href = "receipt.html";
}