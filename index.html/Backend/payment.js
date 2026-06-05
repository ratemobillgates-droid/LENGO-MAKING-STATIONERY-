console.log("payment.js loaded ✅");

/* LOAD DATA */
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const customer = JSON.parse(localStorage.getItem("customer")) || {};

/* DISPLAY CUSTOMER */
function displayCustomer() {

    document.getElementById("customer-name").textContent =
        customer.name || "N/A";

    document.getElementById("customer-phone").textContent =
        customer.phone || "N/A";

    document.getElementById("customer-location").textContent =
        customer.location || "N/A";
}

/* DISPLAY ORDER */
function displayOrder() {

    const box = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    if (!box) return;

    let total = 0;
    box.innerHTML = "";

    cart.forEach(item => {

        const div = document.createElement("div");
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

    if (totalEl) totalEl.textContent = total;

    return total;
}

/* STATUS */
function updateStatus(msg) {
    const el = document.getElementById("payment-status");
    if (el) el.innerHTML = msg;
}

/* PAYSTACK */
function startPayment() {

    const total = displayOrder();
    const email = `${customer.phone}@lengo.co.ke`;

    let handler = PaystackPop.setup({

        key: "YOUR_PAYSTACK_PUBLIC_KEY",
        email: email,
        amount: total * 100,
        currency: "KES",

        metadata: {
            custom_fields: [
                {
                    display_name: "Customer Name",
                    variable_name: "customer_name",
                    value: customer.name
                },
                {
                    display_name: "Phone",
                    variable_name: "phone",
                    value: customer.phone
                }
            ]
        },

        callback: function (response) {

            updateStatus("✅ Payment Successful");

            localStorage.setItem("paymentMethod", "Paystack");
            localStorage.setItem("paymentReference", response.reference);

            setTimeout(() => {
                window.location.href = "receipt.html";
            }, 1500);
        },

        onClose: function () {
            updateStatus("❌ Payment Cancelled");
        }
    });

    handler.openIframe();
}

/* INIT */
displayCustomer();
displayOrder();

/* BUTTON */
document.getElementById("pay-btn")?.addEventListener("click", startPayment);