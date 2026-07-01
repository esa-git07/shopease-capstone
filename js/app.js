const featuredProducts = document.getElementById("featured-products");
const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");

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

// Add item to cart
function addToCart(id) {

    const selectedProduct = products.find(product => product.id === id);

    if (selectedProduct) {

        cart.push(selectedProduct);

        saveCart();

        alert(selectedProduct.name + " has been added to your cart.");

    }

}

// Create product card
function createCard(product) {

    return `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <div class="price">$${product.price}</div>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>

        </div>
    `;

}

// Home Page Featured Products
if (featuredProducts) {

    featuredProducts.innerHTML = "";

    products.slice(0,4).forEach(product => {

        featuredProducts.innerHTML += createCard(product);

    });

}

// Products Page
if (productList) {

    displayProducts(products);

}

// Display Products
function displayProducts(productArray){

    productList.innerHTML = "";

    productArray.forEach(product => {

        productList.innerHTML += createCard(product);

    });

}

// Search Functionality
const searchInput = document.getElementById("search");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const keyword = searchInput.value.toLowerCase();

        const filteredProducts = products.filter(product =>

            product.name.toLowerCase().includes(keyword)

        );

        displayProducts(filteredProducts);

    });

}

// Category Filters
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click",()=>{

        const category = button.dataset.category;

        if(category === "All"){

            displayProducts(products);

        }

        else{

            const filteredProducts = products.filter(product => product.category === category);

            displayProducts(filteredProducts);

        }

    });

});

// Update cart count when page loads
updateCartCount();