// SliceHub JavaScript

// Load Cart from Local Storage
let cart = JSON.parse(localStorage.getItem("slicehub_cart")) || [];


// Update Cart Count
function updateCartCount() {
    let count = document.getElementById("cartCount");

    if (count) {
        count.innerText = cart.length;
    }
}


// Save Cart
function saveCart() {
    localStorage.setItem("slicehub_cart", JSON.stringify(cart));
    updateCartCount();
}


// Add Pizza to Cart
function addToCart(name, price) {

    let pizza = {
        name: name,
        price: Number(price)
    };

    cart.push(pizza);

    saveCart();

    alert(name + " added to cart successfully!");
}


// Search Pizza
function searchPizza() {

    let input = document.getElementById("searchBox").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {

        let title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}


// Show Cart Items
function showCart() {

    let box = document.getElementById("cartItems");
    let total = document.getElementById("cartTotal");

    if (!box || !total) return;

    box.innerHTML = "";

    let amount = 0;

    if (cart.length === 0) {

        box.innerHTML = "<p class='emptyCart'>Your cart is empty 🍕</p>";

        total.innerText = "0";

        return;
    }

    cart.forEach(function(item, index) {

        amount += Number(item.price);

        box.innerHTML += `
            <div class="cartItem">

                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    total.innerText = amount;
}


// Remove Item
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    showCart();
}


// Clear Cart
function clearCart() {

    cart = [];

    saveCart();

    showCart();
}


// Page Load
document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    showCart();

});
