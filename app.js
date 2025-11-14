// Product list referencing images in images/ folder
const products = [
    { id: 1, name: "Vitamin C 1000mg", price: 2500, img: "images/vitc.jpg" },
    { id: 2, name: "Blood Tonic", price: 3500, img: "images/syrup.jpg" },
    { id: 3, name: "Paracetamol Tablets", price: 1200, img: "images/paracetamol.jpg" },
    { id: 4, name: "Gentle Face Wash", price: 800, img: "images/facewash.jpg" }
];

// Load featured products
if (document.getElementById("featured-products")) {
    const box = document.getElementById("featured-products");
    products.slice(0, 2).forEach(p => { box.innerHTML += productCard(p); });
}

// Load all products
if (document.getElementById("product-list")) {
    const box = document.getElementById("product-list");
    products.forEach(p => { box.innerHTML += productCard(p); });
}

// Generate product card
function productCard(p) {
    return `
    <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₦${p.price}</p>
        <a href="product.html?id=${p.id}" class="btn">View</a>
    </div>
    `;
}

// Single product page
if (document.getElementById("product-details")) {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const p = products.find(x => x.id == id) || products[0];

    document.getElementById("product-details").innerHTML = `
        <div class="product-page-inner">
            <img src="${p.img}" alt="${p.name}" style="width:300px;">
            <h2>${p.name}</h2>
            <p>₦${p.price}</p>
            <button class="btn" onclick="addToCart(${p.id})">Add To Cart</button>
        </div>
    `;
}

// ---------------- CART ---------------- //
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function addToCart(id) {
    const item = cart.find(x => x.id == id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

if (document.getElementById("cart-items")) {
    let output = "";
    let total = 0;

    cart.forEach(item => {
        const p = products.find(x => x.id == item.id);
        output += `<p>${p.name} x ${item.qty} — ₦${p.price * item.qty}</p>`;
        total += p.price * item.qty;
    });

    document.getElementById("cart-items").innerHTML = output;
    document.getElementById("cart-total").innerText = "Total: ₦" + total;
}

function checkout() {
    alert("This is a demo checkout. Integrate Paystack for real payments.");
}
