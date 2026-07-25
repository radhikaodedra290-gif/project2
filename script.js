// ---------- SliceHub Script ----------

// Cart ko Local Storage se load karo
let cart = JSON.parse(localStorage.getItem("slicehub_cart")) || [];

// Cart Count Update
function updateCartCount() {
    let count = document.getElementById("cartCount");
    if (count) {
        count.innerText = cart.length;
    }
}

// Add Pizza to Cart
function addToCart(name, price) {

    let pizza = {
        name: name,
        price: price
    };

    cart.push(pizza);

    localStorage.setItem("slicehub_cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart successfully!");
}

// Search Pizza
function searchPizza() {

    let input = document.getElementById("searchBox").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card){

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

}

// Page Load
window.onload = function(){

    updateCartCount();

};