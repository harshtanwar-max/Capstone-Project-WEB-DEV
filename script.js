
// SHOPNEST PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 3,
        name: "Modern Table Lamp",
        category: "Home",
        price: 1499,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 4,
        name: "Stylish Watch",
        category: "Fashion",
        price: 1799,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1299,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 6,
        name: "Coffee Mug Set",
        category: "Home",
        price: 799,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
    }
];

// LOAD SAVED DATA
let cart = JSON.parse(localStorage.getItem("shopnestCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopnestWishlist")) || [];
let currentUser = JSON.parse(localStorage.getItem("shopnestUser")) || null;
let authMode = "register";

// DISPLAY PRODUCTS
function displayProducts(items) {
    const productList = document.getElementById("productList");

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found. Try another search.</p>";
        return;
    }

    productList.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price.toLocaleString("en-IN")}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

            <button class="wish-button"
                onclick="toggleWishlist(${product.id})">
                ${wishlist.includes(product.id) ? "♥ Saved" : "♡ Wishlist"}
            </button>
        </div>
    `).join("");
}

// SEARCH PRODUCTS
document.getElementById("searchInput").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filtered);
});

// CATEGORY FILTER
function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(product =>
            product.category === category
        );
        displayProducts(filtered);
    }

    document.getElementById("searchInput").value = "";
}

// ADD TO CART
function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    saveCart();
    alert("Product added to your cart!");
}

// SAVE CART
function saveCart() {
    localStorage.setItem("shopnestCart", JSON.stringify(cart));
    updateCartCount();
}

// UPDATE CART COUNT
function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").textContent = total;
}

// ADD OR REMOVE WISHLIST
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        alert("Removed from wishlist.");
    } else {
        wishlist.push(id);
        alert("Added to wishlist!");
    }

    localStorage.setItem("shopnestWishlist", JSON.stringify(wishlist));
    displayProducts(products);
}

// CART PANEL
function showCart() {
    closePanels();

    let panel = document.getElementById("cartPanel");

    if (!panel) {
        panel = document.createElement("div");
        panel.id = "cartPanel";
        panel.className = "side-panel";
        document.body.appendChild(panel);
    }

    let total = 0;

    let itemsHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        total += product.price * item.quantity;

        return `
            <div class="panel-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="panel-item-info">
                    <b>${product.name}</b>
                    <p>₹${product.price.toLocaleString("en-IN")}</p>
                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                    <button onclick="removeFromCart(${product.id})">Remove</button>
                </div>
            </div>
        `;
    }).join("");

    panel.innerHTML = `
        <button class="panel-close" onclick="closePanels()">×</button>
        <h2>Your Shopping Cart 🛒</h2>
        ${itemsHTML || '<p class="empty-message">Your cart is empty.</p>'}
        <p class="panel-total">Total: ₹${total.toLocaleString("en-IN")}</p>
        <button class="checkout-button" onclick="checkout()">
            Proceed to Checkout
        </button>
    `;

    panel.style.display = "block";
}

// CHANGE PRODUCT QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    showCart();
}

// REMOVE PRODUCT
function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    saveCart();
    showCart();
}

// WISHLIST PANEL
function showWishlist() {
    closePanels();

    let panel = document.getElementById("wishlistPanel");

    if (!panel) {
        panel = document.createElement("div");
        panel.id = "wishlistPanel";
        panel.className = "side-panel";
        document.body.appendChild(panel);
    }

    const savedProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    panel.innerHTML = `
        <button class="panel-close" onclick="closePanels()">×</button>
        <h2>Your Wishlist ♡</h2>

        ${savedProducts.map(product => `
            <div class="panel-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="panel-item-info">
                    <b>${product.name}</b>
                    <p>₹${product.price.toLocaleString("en-IN")}</p>
                    <button onclick="addToCart(${product.id})">Add to Cart</button>
                    <button onclick="toggleWishlist(${product.id}); showWishlist();">
                        Remove
                    </button>
                </div>
            </div>
        `).join("") || '<p class="empty-message">Your wishlist is empty.</p>'}
    `;

    panel.style.display = "block";
}

// CLOSE CART OR WISHLIST
function closePanels() {
    document.querySelectorAll(".side-panel").forEach(panel => {
        panel.style.display = "none";
    });
}

// LOGIN POPUP
function openLogin() {
    document.getElementById("loginPopup").style.display = "flex";
    document.getElementById("loginMessage").textContent = "";
    updateAuthScreen();
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

// SWITCH LOGIN AND REGISTRATION
function toggleAuthMode() {
    authMode = authMode === "register" ? "login" : "register";
    updateAuthScreen();
}

function updateAuthScreen() {
    const isRegister = authMode === "register";

    document.getElementById("authHeading").textContent =
        isRegister ? "Create Your Account" : "Welcome Back";

    document.getElementById("nameField").style.display =
        isRegister ? "block" : "none";

    document.getElementById("authButton").textContent =
        isRegister ? "Register" : "Login";

    document.querySelector(".auth-switch").innerHTML = isRegister
        ? 'Already registered? <a href="#" onclick="toggleAuthMode(); return false;">Login here</a>'
        : 'New to ShopNest? <a href="#" onclick="toggleAuthMode(); return false;">Create account</a>';
}

// REGISTER OR LOGIN USER
function registerUser() {
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim().toLowerCase();
    const password = document.getElementById("userPassword").value;
    const message = document.getElementById("loginMessage");

    if (!email || password.length < 6 ||
        (authMode === "register" && !name)) {
        message.textContent = "Please fill all fields. Password needs 6 characters.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("shopnestUsers")) || [];

    if (authMode === "register") {
        const exists = users.some(user => user.email === email);

        if (exists) {
            message.textContent = "This email is already registered. Please login.";
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem("shopnestUsers", JSON.stringify(users));

        message.textContent = "Registration successful! You can now login.";
        authMode = "login";
        updateAuthScreen();
    } else {
        const user = users.find(user =>
            user.email === email && user.password === password
        );

        if (!user) {
            message.textContent = "Incorrect email or password.";
            return;
        }

        currentUser = { name: user.name, email: user.email };
        localStorage.setItem("shopnestUser", JSON.stringify(currentUser));

        message.textContent = "Login successful. Welcome " + user.name + "!";
        setTimeout(closeLogin, 1000);
    }
}

// DEMO CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!currentUser) {
        alert("Please login before checkout.");
        openLogin();
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) total += product.price * item.quantity;
    });

    const choice = prompt(
        "DEMO CHECKOUT\n" +
        "Total amount: ₹" + total.toLocaleString("en-IN") +
        "\n\nType UPI, CARD or COD to select payment method:"
    );

    if (!choice) return;

    const method = choice.trim().toUpperCase();

    if (!["UPI", "CARD", "COD"].includes(method)) {
        alert("Please choose UPI, CARD or COD.");
        return;
    }

    alert(
        "Demo order placed successfully!\n" +
        "Payment method: " + method +
        "\nNo real payment was collected."
    );

    cart = [];
    saveCart();
    closePanels();
}

// START WEBSITE
displayProducts(products);
updateCartCount();