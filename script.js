// =========================================================
// CONFIGURACIÓN GENERAL DE CASA NOBEL
// =========================================================
// Reemplazá este número por el WhatsApp real de Casa Nobel (con código de país 549)
const WHATSAPP_NUMBER = "345 428-8991";

// Base de datos de productos (Fácil de ampliar agregando nuevos objetos)
const PRODUCTS = [
    {
        id: 1,
        name: "Casio MTP-1215A-2A",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/Casio1.jpg",
        description: "Diseño clásico y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, indicador de fecha y cristal mineral.",
    },
    {
        id: 2,
        name: "Casio MTP-V005D-2B4",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/Casio2.jpg",
        description: "Diseño moderno y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, tres agujas y cristal mineral, ideal para el uso diario."
    },
    {
        id: 3,
        name: "Smartwatch Nobel Fit Pro AMOLED",
        category: "relojes",
        brand: "Smartwatch",
        price: 115000,
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
        description: "Pantalla AMOLED HD, llamadas Bluetooth, monitoreo cardíaco, oxígeno en sangre y batería de 10 días."
    },
    {
        id: 4,
        name: "Festina Chronograph Acero Azul",
        category: "relojes",
        brand: "Festina",
        price: 260000,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
        description: "Cronógrafo de precisión suiza, caja de acero inoxidable 316L y cristal mineral reforzado."
    },
    {
        id: 5,
        name: "Seiko 5 Sports Automático",
        category: "relojes",
        brand: "Seiko",
        price: 390000,
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=600&q=80",
        description: "Movimiento automático japonés sin pila, bisel giratorio unidireccional y fondo transparente."
    },
    {
        id: 6,
        name: "Lentes Ray-Ban Aviator Classic",
        category: "lentes",
        brand: "Ray-Ban",
        price: 210000,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
        description: "Montura metálica dorada ultraliviana con cristales G-15 polarizados y protección UV400 total."
    },
    {
        id: 7,
        name: "Lentes Ray-Ban Wayfarer Black",
        category: "lentes",
        brand: "Ray-Ban",
        price: 198000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
        description: "Diseño atemporal en acetato de alta densidad con bisagras reforzadas y estuche original."
    },
    {
        id: 8,
        name: "Lentes Spy Helm Polarizados",
        category: "lentes",
        brand: "Spy",
        price: 125000,
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80",
        description: "Tecnología Happy Lens que mejora el contraste y el color, armazón Grilamid súper resistente."
    },
    {
        id: 9,
        name: "Lentes Oakley Holbrook Matte",
        category: "lentes",
        brand: "Oakley",
        price: 230000,
        image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80",
        description: "Lentes Prizm con óptica de alta definición, ideales para conducción y actividades al aire libre."
    },
    {
        id: 10,
        name: "Pulsera Eslabones Acero Quirúrgico",
        category: "accesorios",
        brand: "Casa Nobel",
        price: 45000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
        description: "Acero quirúrgico 316L hipoalergénico con cierre de seguridad reforzado y presentación de regalo."
    }
];

// Estado de filtros actuales
let currentCategory = "all";
let currentBrand = "all";
let currentSearch = "";

// Referencias al DOM
const productsGrid = document.getElementById("productsGrid");
const brandPillsContainer = document.getElementById("brandPills");
const catalogTitle = document.getElementById("catalogTitle");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const navbar = document.getElementById("navbar");

// =========================================================
// EFECTO BARRA SUPERIOR AL HACER SCROLL
// =========================================================
window.addEventListener("scroll", () => {
    if (window.scrollY > 45) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// =========================================================
// RENDERIZADO DE PRODUCTOS Y FILTROS
// =========================================================
function formatPrice(value) {
    if (value === null || value === undefined || value === 0) {
        return "Consultar precio";
    }

    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(value);
}

function renderBrandPills(category) {
    brandPillsContainer.innerHTML = "";
    if (category === "all") return;

    const brands = [...new Set(
        PRODUCTS.filter(p => p.category === category).map(p => p.brand)
    )];

    if (brands.length > 0) {
        const allBtn = document.createElement("button");
        allBtn.className = `brand-pill ${currentBrand === "all" ? "active" : ""}`;
        allBtn.textContent = "Todas las marcas";
        allBtn.onclick = () => filterBySubcategory(category, "all", `Todos en ${capitalize(category)}`);
        brandPillsContainer.appendChild(allBtn);

        brands.forEach(brand => {
            const btn = document.createElement("button");
            btn.className = `brand-pill ${currentBrand.toLowerCase() === brand.toLowerCase() ? "active" : ""}`;
            btn.textContent = brand;
            btn.onclick = () => filterBySubcategory(category, brand, `${capitalize(category)} ${brand}`);
            brandPillsContainer.appendChild(btn);
        });
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderProducts() {
    const filtered = PRODUCTS.filter(product => {
        const matchCategory = currentCategory === "all" || product.category === currentCategory;
        const matchBrand = currentBrand === "all" || product.brand.toLowerCase() === currentBrand.toLowerCase();
        const query = currentSearch.toLowerCase().trim();
        const matchSearch = !query ||
            product.name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return matchCategory && matchBrand && matchSearch;
    });

    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
        resultsCount.textContent = "0 artículos encontrados";
        return;
    }

    emptyState.classList.add("hidden");
    resultsCount.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "producto" : "productos"}`;

    filtered.forEach(product => {
        const waText = encodeURIComponent(`Hola Casa Nobel! Me interesa el producto: *${product.name}* (${formatPrice(product.price)}). ¿Tienen stock?`);
        const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-img-wrap">
                <span class="brand-badge">${product.brand}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <div class="card-actions">
                        <button class="btn-icon" title="Ver detalles" onclick="openModal(${product.id})">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-wa-card">
                            <i class="fa-brands fa-whatsapp"></i> Consultar
                        </a>
                    </div>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function updateActiveCategoryPill(category) {
    document.querySelectorAll("#categoryPills .pill").forEach(pill => {
        pill.classList.toggle("active", pill.dataset.cat === category);
    });
}

function filterByCategory(category, titleText) {
    currentCategory = category;
    currentBrand = "all";
    catalogTitle.textContent = titleText;
    updateActiveCategoryPill(category);
    renderBrandPills(category);
    renderProducts();
    closeMobileMenu();
}

function filterBySubcategory(category, brand, titleText) {
    currentCategory = category;
    currentBrand = brand;
    catalogTitle.textContent = titleText;
    updateActiveCategoryPill(category);
    renderBrandPills(category);
    renderProducts();
    closeMobileMenu();
}

function resetFilters() {
    currentCategory = "all";
    currentBrand = "all";
    currentSearch = "";
    searchInput.value = "";
    clearSearchBtn.classList.remove("visible");
    catalogTitle.textContent = "Todos los Productos";
    updateActiveCategoryPill("all");
    renderBrandPills("all");
    renderProducts();
    closeMobileMenu();
}

// =========================================================
// BUSCADOR EN TIEMPO REAL
// =========================================================
searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    clearSearchBtn.classList.toggle("visible", currentSearch.length > 0);

    if (currentSearch.trim().length > 0) {
        catalogTitle.textContent = `Resultados para "${currentSearch}"`;
        const catalogEl = document.getElementById("catalogo");
        if (window.scrollY < catalogEl.offsetTop - 150) {
            catalogEl.scrollIntoView({ behavior: "smooth" });
        }
    } else {
        catalogTitle.textContent = "Todos los Productos";
    }
    renderProducts();
});

clearSearchBtn.addEventListener("click", () => {
    resetFilters();
});

// =========================================================
// MODAL DE DETALLES
// =========================================================
const modalOverlay = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

function openModal(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const waText = encodeURIComponent(`Hola Casa Nobel! Quisiera comprar o consultar por: *${product.name}* (${formatPrice(product.price)}).`);
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    modalBody.innerHTML = `
        <div class="modal-grid">
            <img src="${product.image}" alt="${product.name}">
            <div class="modal-details">
                <span class="section-subtitle">${product.brand} — ${product.category.toUpperCase()}</span>
                <h3 style="font-size:1.35rem; color:var(--nobel-navy); margin:6px 0 12px;">${product.name}</h3>
                <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:16px;">${product.description}</p>
                <div style="font-size:1.5rem; font-weight:800; color:var(--nobel-navy); margin-bottom:16px;">${formatPrice(product.price)}</div>
                <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:18px;">
                    <i class="fa-solid fa-truck-fast" style="color:var(--nobel-gold);"></i> Envío a todo el país por Andreani o Correo Argentino.
                </p>
                <a href="${waLink}" target="_blank" class="btn btn-primary" style="width:100%;">
                    <i class="fa-brands fa-whatsapp"></i> Pedir por WhatsApp
                </a>
            </div>
        </div>
    `;
    modalOverlay.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => modalOverlay.classList.add("hidden"));
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add("hidden");
});

// =========================================================
// MENÚ MÓVIL
// =========================================================
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

function closeMobileMenu() {
    navLinks.classList.remove("active");
}

// Inicializar catálogo al cargar
renderProducts();
