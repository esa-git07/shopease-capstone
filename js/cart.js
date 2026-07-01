const cartContainer = document.getElementById("cart-items");
const totalPrice = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");
const cartCount = document.getElementById("cart-count");

// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart counter
function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Display cart
function displayCart() {

    if (!cartContainer || !totalPrice) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="cart-item">
                <h3>Your shopping cart is empty.</h3>
            </div>
        `;

        totalPrice.textContent = "Total : $0";
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        total += Number(product.price);

        cartContainer.innerHTML += `
            <div class="cart-item">

                <div>
                    <h3>${product.name}</h3>
                    <p>${product.category}</p>
                    <strong>$${product.price}</strong>
                </div>

                <button class="remove-btn" onclick="removeProduct(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    totalPrice.textContent = "Total : $" + total;

    updateCartCount();
}

// Remove one product
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}

// Clear cart
if (clearCartBtn) {

    clearCartBtn.addEventListener("click", function () {

        if (confirm("Are you sure you want to clear the cart?")) {

            cart = [];

            saveCart();

            displayCart();

        }

    });

}

// Load page
displayCart();