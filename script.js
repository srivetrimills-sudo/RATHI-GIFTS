
// ==================================
// UNTITLED - SHOPPING WEBSITE
// ==================================

// YOUR WHATSAPP NUMBER
const whatsappNumber = "9087470910";

// PRODUCT DETAILS
const products = [
    {
        id: 1,
        name: "Key chain",
        price: 99,
        category: "ACCESSORIES",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Pink+Bow"
    },
    {
        id: 2,
        name: "Hair Ties",
        price: 199,
        category: "JEWELLERY",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Necklace"
    },
    {
        id: 3,
        name: "Customize bouquet",
        price: 399,
        category: "FASHION",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Fashion"
    },
    {
        id: 4,
        name: Cute Soft Idol Toys          ",
        price: 249,
        category: "BEAUTY",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Beauty"
    },
    {
        id: 5,
        name: "Ribbon Hair Band",
        price: 149,
        category: "ACCESSORIES",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Hair+Band"
    },
    {
        id: 6,
        name: "Heart Bracelet",
        price: 179,
        category: "JEWELLERY",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Bracelet"
    },
    {
        id: 7,
        name: "Cute Pink Dress",
        price: 599,
        category: "FASHION",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Dress"
    },
    {
        id: 8,
        name: "Lip Gloss",
        price: 129,
        category: "BEAUTY",
        image: "https://placehold.co/500x500/ffe1ed/a94f78?text=Lip+Gloss"
    }
];

// CART
let cart = [];

// DISPLAY PRODUCTS
function displayProducts(category = "ALL") {

    const list = document.getElementById("productList");

    list.innerHTML = "";

    const filtered = products.filter(product => {
        return category === "ALL" || product.category === category;
    });

    filtered.forEach(product => {

        list.innerHTML += `
            <div class="card">

                <img src="${product.image}" alt="${product.name}">

                <div class="info">

                    <h3>${product.name}</h3>

                    <div class="price">
                        ₹${product.price}
                    </div>

                    <button onclick="addToCart(${product.id})">
                        ADD TO BAG ♡
                    </button>

                </div>

            </div>
        `;

    });

}

// CATEGORY FILTER
function filterProducts(category, button) {

    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    displayProducts(category);

}

// ADD TO CART
function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to your bag! 🎀");

}

// UPDATE CART
function updateCart() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("count").innerText = count;

    document.getElementById("total").innerText = total;

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(item => {

        cartItems.innerHTML += `
            <div class="cart-item">

                <b>${item.name}</b>

                <p>₹${item.price} × ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">
                    −
                </button>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </div>
        `;

    });

}

// CHANGE QUANTITY
function changeQuantity(id, change) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(p => p.id !== id);

    }

    updateCart();

}

// OPEN CART
function openCart() {

    document.getElementById("cartPanel")
        .classList.add("open");

}

// CLOSE CART
function closeCart() {

    document.getElementById("cartPanel")
        .classList.remove("open");

}

// WHATSAPP CHECKOUT
function checkout() {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }

    let message = "Hello UNTITLED! 🎀\n\nI want to order:\n\n";

    cart.forEach(item => {

        message +=
            item.name +
            " - ₹" +
            item.price +
            " x " +
            item.quantity +
            " = ₹" +
            item.price * item.quantity +
            "\n";

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += "\nTotal: ₹" + total;

    message += "\n\nPlease confirm my order.";

    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}

// INITIAL LOAD
displayProducts();
updateCart();
