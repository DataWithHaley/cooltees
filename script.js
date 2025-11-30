// =====================
// MOBILE MENU
// =====================
function toggleMenu() {
    const nav = document.getElementById("nav-menu");
    const burger = document.querySelector(".hamburger");
    if (nav && burger) {
        nav.classList.toggle("open");
        burger.classList.toggle("open");
    }
}

/* ==========================================
   STATIC PRODUCTS (NO FIREBASE)
========================================== */
const PRODUCTS = {
    graphic: {
        title: "Graphic Tee",
        price: 22.99,
        image: "https://via.placeholder.com/400x400?text=Graphic+Tee",
        description: "Bold graphics printed on soft, breathable cotton.",
        sizes: ["S", "M", "L", "XL"]
    },
    streetwear: {
        title: "Streetwear Tee",
        price: 34.99,
        image: "https://via.placeholder.com/400x400?text=Streetwear+Tee",
        description: "Oversized streetwear fit with premium feel.",
        sizes: ["S", "M", "L", "XL"]
    },
    cool: {
        title: "Cool Tee",
        price: 24.99,
        image: "https://via.placeholder.com/400x400?text=Cool+Tee",
        description: "Clean design, everyday tee that goes with anything.",
        sizes: ["S", "M", "L", "XL"]
    },
    summer: {
        title: "Summer Tee",
        price: 19.99,
        image: "https://via.placeholder.com/400x400?text=Summer+Tee",
        description: "Lightweight tee perfect for warm days.",
        sizes: ["S", "M", "L", "XL"]
    },
    classic: {
        title: "Classic Tee",
        price: 29.99,
        image: "https://via.placeholder.com/400x400?text=Classic+Tee",
        description: "Timeless crew neck with a clean, minimal look.",
        sizes: ["S", "M", "L", "XL"]
    },
    premium: {
        title: "Premium Tee",
        price: 39.99,
        image: "https://via.placeholder.com/400x400?text=Premium+Tee",
        description: "High-end cotton and upgraded stitching.",
        sizes: ["S", "M", "L", "XL"]
    }
};

/* Render a product card */
function renderProductCard(id, p) {
    return `
        <div class="product">
            <img src="${p.image}" alt="${p.title}">
            <div class="product-info">
                <h3>${p.title}</h3>
                <p>$${p.price.toFixed(2)}</p>
                <button onclick="location.href='product.html?id=${id}'">
                    View Product
                </button>
            </div>
        </div>
    `;
}

/* ==========================================
   PAGE LOADER
========================================== */
document.addEventListener("DOMContentLoaded", () => {

    // ---------- HOME PAGE ----------
    const featuredContainer = document.getElementById("featured-products");
    if (featuredContainer) {
        featuredContainer.innerHTML = "";
        const featuredIds = ["graphic", "streetwear", "cool", "summer"];
        featuredIds.forEach(id => {
            const p = PRODUCTS[id];
            if (p) featuredContainer.innerHTML += renderProductCard(id, p);
        });
    }

    // ---------- SHOP PAGE ----------
    const shopList = document.getElementById("products-list");
    if (shopList) {
        shopList.innerHTML = "";
        Object.entries(PRODUCTS).forEach(([id, p]) => {
            shopList.innerHTML += renderProductCard(id, p);
        });
    }

    // ---------- PRODUCT PAGE ----------
    const productContainer = document.getElementById("productContainer");
    if (productContainer) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");
        const p = PRODUCTS[id];

        if (!p) {
            productContainer.innerHTML = "<h2>Product not found.</h2>";
            return;
        }

        productContainer.innerHTML = `
            <div class="product-page">
                <div class="product-page-image">
                    <img src="${p.image}" alt="${p.title}">
                </div>

                <div class="product-page-info">
                    <h2>${p.title}</h2>
                    <p class="product-price">$${p.price.toFixed(2)}</p>

                    <label for="sizeSelect">Size</label>
                    <select id="sizeSelect">
                        ${p.sizes.map(size => `<option value="${size}">${size}</option>`).join("")}
                    </select>

                    <p class="product-description">${p.description}</p>

                    <button class="add-to-cart-btn">Add to Cart</button>
                </div>
            </div>
        `;
    }
});


