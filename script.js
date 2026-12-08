// SUPABASE DATABASE CONNECTION
// ==========================================

let products = [];
let cart = [];

// ==========================================
// LOAD PRODUCTS FROM SUPABASE
// ==========================================

async function loadProducts() {

    try {

        const { data, error } = await supabaseClient
            .from("products")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        products = data || [];

        displayStoreProducts();

    } catch (error) {

        console.error("Product loading error:", error);

        document.getElementById("fashion-products").textContent =
            "Unable to load products.";

        document.getElementById("beauty-products").textContent =
            "Unable to load products.";

        document.getElementById("electronics-products").textContent =
            "Unable to load products.";

    }

}

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayStoreProducts() {

    const fashion = document.getElementById("fashion-products");
    const beauty = document.getElementById("beauty-products");
    const electronics = document.getElementById("electronics-products");

    fashion.innerHTML = "";
    beauty.innerHTML = "";
    electronics.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.image_url || "";
        image.alt = product.name;
        image.className = "product-image";

        image.onerror = function() {
            this.alt = "Product image unavailable";
        };

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";

        price.textContent =
            "KSh " + Number(product.price).toLocaleString("en-KE");

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {
            addToCart(product.id);
        });

        card.append(image, name, price, button);

        if (product.category === "Fashion") {
            fashion.appendChild(card);

        } else if (product.category === "Beauty") {
            beauty.appendChild(card);

        } else if (product.category === "Electronics") {
            electronics.appendChild(card);
        }

    });

}

// ==========================================
// SHOPPING CART
// ==========================================

function addToCart(id) {

    const product = products.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!product) return;

    cart.push(product);

    displayCart();

}

// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";
        cartTotal.textContent = "Total: KSh 0";

        return;
    }

    let total = 0;

    cart.forEach(function(product, index) {

        total += Number(product.price);

        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");

        name.textContent =
            product.name + " - KSh " +
            Number(product.price).toLocaleString("en-KE");

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.addEventListener("click", function() {

            cart.splice(index, 1);

            displayCart();

        });

        row.append(name, remove);

        cartItems.appendChild(row);

    });

    const discount = cart.length >= 5 ? total * 0.05 : 0;

    total -= discount;

    cartTotal.textContent =
        "Total: KSh " +
        total.toLocaleString("en-KE", {
            minimumFractionDigits: 2
        });

}

// ==========================================
// WHATSAPP CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;
    }

    let total = 0;

    let orderMessage =
        "Hello RUWANS LUXE! I would like to place an order.\n\n";

    cart.forEach(function(product) {

        total += Number(product.price);

        orderMessage +=
            product.name +
            " - KSh " +
            Number(product.price).toLocaleString("en-KE") +
            "\n";

    });

    const discount = cart.length >= 5 ? total * 0.05 : 0;

    total -= discount;

    orderMessage +=
        "\nTotal: KSh " +
        total.toLocaleString("en-KE", {
            minimumFractionDigits: 2
        });

    orderMessage +=
        "\n\nPlease send me the M-Pesa payment instructions.";

    const whatsappNumber = "254754303739";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(orderMessage);

    window.open(whatsappURL, "_blank");

}

// ==========================================
// CONNECT CHECKOUT BUTTON
// ==========================================

const checkoutButton =
    document.getElementById("checkout-button");

if (checkoutButton) {

    checkoutButton.addEventListener("click", checkout);

}

// ==========================================
// START WEBSITE
// ==========================================

displayCart();

loadProducts();