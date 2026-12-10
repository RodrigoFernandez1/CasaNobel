// =========================================================
// CONFIGURACIÓN GENERAL DE CASA NOBEL
// =========================================================
// Reemplazá este número por el WhatsApp real de Casa Nobel (con código de país 549)
const WHATSAPP_NUMBER = "3454288991";

// Base de datos de productos (Fácil de ampliar agregando nuevos objetos)
const PRODUCTS = [

    // --- RELOJES CASIO ---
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
        image: "Productos fotos/casio2.jpg",
        description: "Diseño moderno y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, tres agujas y cristal mineral, ideal para el uso diario.",
    },
    {
        id: 3,
        name: "Casio MTP-1215A-2A",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio3.jpg",
        description: "Diseño retro con personalidad, pantalla analógica-digital, doble horario, cronómetro, alarma y correa de acero inoxidable. Un modelo unisex ideal para destacar con estilo.",
    },
    {
        id: 4,
        name: "Casio MTP-1183G-7A",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio4.jpg",
        description: "Diseño clásico de dos tonos, con detalles dorados y plateados. Cuenta con movimiento de cuarzo, indicador de fecha, malla de acero inoxidable y cristal mineral. Elegancia y distinción para cualquier ocasión.",
    },
    {
        id: 4,
        name: "Casio MTP-1370G",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio5.jpg",
        description: "Diseño elegante con acabado dorado y estilo clásico. Cuenta con movimiento de cuarzo, indicador de día y fecha, cristal mineral y resistencia al agua de hasta 50 metros. Ideal para destacar en cualquier ocasión.."
    },
    {
        id: 5,
        name: "Casio MTP-V005D-7B4",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio6.jpg",
        description: "Diseño clásico y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, tres agujas, cristal mineral y resistencia al agua. Ideal para el uso diario."
    },
    {
        id: 6,
        name: "Casio MTP-VD01D",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio7.jpg",
        description: "Diseño deportivo y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, indicador de fecha, cristal mineral y resistencia al agua de hasta 50 metros. Ideal para un estilo moderno y versátil."
    },
    {
        id: 7,
        name: "Casio MTP-1215A-7A",
        category: "relojes",
        brand: "Casio",
        price: "Consulte precio",
        image: "Productos fotos/casio8.jpg",
        description: "Diseño clásico y elegante, con caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, tres agujas, indicador de fecha y cristal mineral. Ideal para un estilo distinguido y el uso diario."
    },
    {
        id: 8,
        name: "Casio MTP-V006D-1B2",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio9.jpg",
        description: "Diseño clásico y elegante, con esfera negra, caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, indicador de día y fecha, tres agujas y cristal mineral. Ideal para un estilo sofisticado y versátil."
    },
    {
        id: 9,
        name: "Casio MTP-1215A-1A",
        category: "relojes",
        brand: "Casio",
        price: "Consultar precio",
        image: "Productos fotos/casio10.jpg",
        description: "Diseño clásico y elegante, con esfera negra, caja y malla de acero inoxidable. Cuenta con movimiento de cuarzo, tres agujas, indicador de fecha y cristal mineral. Ideal para un estilo sofisticado y versátil."
    },

    // --- RELOJES KNOCK OUT ---
        {
        id: 10,
        name: "Knock out KN2615-043",
        category: "relojes",
        brand: "Knock out",
        price: "Consultar precio",
        image: "Productos fotos/knockout1.jpg",
        description: "Diseño clásico y elegante, con caja metálica y correa de simil cuero. Cuenta con movimiento analógico y calendario, ideal para un estilo sofisticado y versátil.  "
    },
    {
        id: 11,
        name: "Knock out kn2602",
        category: "relojes",
        brand: "Knock out",
        price: "Consultar precio",
        image: "Productos fotos/knockout2.jpg",
        description: "Diseño clásico y elegante, con caja metálica y correa de simil cuero. Cuenta con movimiento analógico de cuarzo y cristal reforzado. Ideal para quienes buscan un estilo sobrio y distinguido."
    },
    {
        id: 12,
        name: "Analógico Knock Out – Correa de Cuero Marrón",
        category: "relojes",
        brand: "Knock out",
        price: "Consultar precio",
        image: "Productos fotos/knockout3.jpg",
        description: "Diseño urbano y moderno con caja plateada, cuadrante claro con índices en relieve, doble calendario (día y fecha) y correa de cuero marrón con costuras al tono. Ideal para uso diario."
    },
    {
        id: 13,
        name: "Analógico Knock Out – Correa de Cuero Azul",
        category: "relojes",
        brand: "Knock out",
        price: "Consultar precio",
        image: "Productos fotos/knockout4.jpg",
        description: "Diseño urbano y moderno con caja plateada, cuadrante azul oscuro con índices plateados en relieve, calendario y correa de cuero azul marino con costuras al tono. Ideal para uso diario."
    },

    // --- RELOJES WILLIAMS ---
    {
        id: 14,
        name: "Analógico Williams – Caja Dorada y Correa Negra",
        category: "relojes",
        brand: "Williams",
        price: "Consultar precio",
        image: "Productos fotos/Williams1.jpg",
        description: "Diseño clásico y minimalista de la marca Williams con caja dorada, cuadrante claro de textura fina, agujas e indicadores dorados y correa negra texturada. Ideal para uso diario o formal."
    },

    // --- RELOJES OKUSAI ---
    {
        id: 14,
        name: "Okusai Classic Gold",
        category: "relojes",
        brand: "Okusai",
        price: "Consultar precio",
        image: "Productos fotos/okusai1.jpg",
        description: "Reloj clásico Okusai con caja dorada, esfera clara con números arábigos y correa marrón texturada, ideal para un estilo elegante y cotidiano."
    },

    // --- RELOJES ORIENT ---
    {
        id: 15,
        name: "Orient Automático Acero 21 Jewels 3 Estrellas",
        category: "relojes",
        brand: "Orient",
        price: "Consultar precio",
        image: "Productos fotos/orient1.jpg",
        description: "Reloj Orient automático de diseño clásico y elegante. Incorpora movimiento mecánico de 21 rubíes, caja y pulsera de acero inoxidable, junto con una esfera de excelente legibilidad. Un modelo que combina tradición relojera, distinción y funcionalidad."
    },
    {
        id: 16,
        name: "Orient Three Star Crystal Automatic Day-Date",
        category: "relojes",
        brand: "Orient",
        price: "Consultar precio",
        image: "Productos fotos/orient2.jpg",
        description: "Reloj Orient de estilo clásico y refinado. Su esfera presenta indicadores metálicos, calendario de día y fecha, y movimiento de diseño tradicional. Cuenta con caja y pulsera de acero inoxidable, ideal para un look elegante y atemporal."
    },

    // --- LENTES INTELIGENTES ---
    {
        id: 32,
        name: "AI Glasses AIMB-G2",
        category: "lentes",
        brand: "AI Glasses",
        price: "Consultar precio",
        image: "Productos fotos/lentes1.webp",
        description: "Cámara, audio e inteligencia artificial en un diseño liviano y moderno. Una nueva manera de conectarte con el mundo.",
    },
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
