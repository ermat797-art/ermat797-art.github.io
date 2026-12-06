
/* =====================================
   BILAL PREMIUM RESTAURANT
   JAVASCRIPT
===================================== */

const dishes = [
    {
        id: 1,
        name: "Грек салаты",
        category: "Салаттар",
        price: 280,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
        description: "Жаңы бадыраң, помидор, сыр жана зайтун.",
        tags: ["Майы аз", "Жашылча көп", "Жеңил", "Ачуу эмес", "Даамдуу"]
    },
    {
        id: 2,
        name: "Тоок эти менен салат",
        category: "Салаттар",
        price: 320,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        description: "Тоок эти, жаңы жашылчалар жана өзгөчө соус.",
        tags: ["Майы аз", "Жашылча көп", "Жеңил", "Даамдуу"]
    },
    {
        id: 3,
        name: "Цезарь салаты",
        category: "Салаттар",
        price: 350,
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800",
        description: "Тоок эти, сыр, салат жалбырагы жана соус.",
        tags: ["Жашылча көп", "Даамдуу"]
    },
    {
        id: 4,
        name: "Гриль тоок",
        category: "Негизги тамактар",
        price: 490,
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
        description: "Атайын татымалдар менен бышырылган тоок.",
        tags: ["Майы аз", "Эттүү", "Ачуу эмес", "Даамдуу"]
    },
    {
        id: 5,
        name: "Стейк",
        category: "Негизги тамактар",
        price: 750,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
        description: "Назик эт, жашылча жана өзгөчө соус.",
        tags: ["Эттүү", "Даамдуу"]
    },
    {
        id: 6,
        name: "Балык жана жашылча",
        category: "Негизги тамактар",
        price: 560,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800",
        description: "Жеңил балык эти жана бууга бышкан жашылчалар.",
        tags: ["Майы аз", "Жашылча көп", "Жеңил", "Ачуу эмес"]
    },
    {
        id: 7,
        name: "Үй шорпосу",
        category: "Шорполор",
        price: 220,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
        description: "Эт жана жашылча менен даярдалган ысык шорпо.",
        tags: ["Эттүү", "Жеңил", "Даамдуу"]
    },
    {
        id: 8,
        name: "Жашылча шорпосу",
        category: "Шорполор",
        price: 190,
        image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800",
        description: "Жаңы жашылчалардан даярдалган шорпо.",
        tags: ["Майы аз", "Жашылча көп", "Жеңил", "Ачуу эмес"]
    },
    {
        id: 9,
        name: "Бургер",
        category: "Фастфуд",
        price: 300,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        description: "Эт, сыр, жашылча жана жумшак булочка.",
        tags: ["Эттүү", "Даамдуу"]
    },
    {
        id: 10,
        name: "Пицца",
        category: "Фастфуд",
        price: 550,
        image: "https://images.unsplash.com/photo- pizza",
        description: "Сыр, жашылча жана даамдуу кошулмалар.",
        tags: ["Жашылча көп", "Даамдуу"]
    },
    {
        id: 11,
        name: "Табигый шире",
        category: "Суусундуктар",
        price: 150,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800",
        description: "Мөмөлөрдөн даярдалган сергитүүчү шире.",
        tags: ["Жеңил", "Ачуу эмес"]
    },
    {
        id: 12,
        name: "Лимонад",
        category: "Суусундуктар",
        price: 130,
        image: "https://images.unsplash.com/photo-1513558161293-cad840e4f0e4?w=800",
        description: "Лимон, жалбыз жана муздак суусундук.",
        tags: ["Жеңил", "Ачуу эмес"]
    },
    {
        id: 13,
        name: "Мөмөлүү десерт",
        category: "Десерттер",
        price: 240,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
        description: "Крем жана жаңы мөмөлөр.",
        tags: ["Жеңил", "Даамдуу"]
    },
    {
        id: 14,
        name: "Шоколад торт",
        category: "Десерттер",
        price: 280,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
        description: "Жумшак шоколад жана крем.",
        tags: ["Даамдуу"]
    }
];


/* =====================================
   STORAGE
===================================== */

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

let cart = readStorage("bilalCart", []);
let favorites = readStorage("bilalFavorites", []);
let currentCategory = "Баары";

function saveData() {
    localStorage.setItem("bilalCart", JSON.stringify(cart));
    localStorage.setItem("bilalFavorites", JSON.stringify(favorites));
}


/* =====================================
   NOTIFICATION
===================================== */

let notificationTimer;

function notify(message) {
    const box = document.getElementById("notification");

    if (!box) return;

    box.textContent = message;
    box.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        box.classList.remove("show");
    }, 2500);
}


/* =====================================
   RENDER MENU
===================================== */

function renderMenu() {

    const grid = document.getElementById("foodGrid");
    const search = document.getElementById("searchInput");

    if (!grid) return;

    const query = search ? search.value.toLowerCase().trim() : "";

    const selectedTastes = [
        ...document.querySelectorAll(".taste-filter:checked")
    ].map(input => input.value);

    const filtered = dishes.filter(dish => {

        const matchesCategory =
            currentCategory === "Баары" ||
            dish.category === currentCategory;

        const text = (
            dish.name + " " +
            dish.description + " " +
            dish.category + " " +
            dish.tags.join(" ")
        ).toLowerCase();

        const matchesSearch = text.includes(query);

        const matchesTaste = selectedTastes.every(
            taste => dish.tags.includes(taste)
        );

        return matchesCategory &&
               matchesSearch &&
               matchesTaste;
    });

    document.getElementById("resultCount").textContent =
        filtered.length + " тамак табылды";

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-message">
                <h3>😔 Тамак табылган жок</h3>
                <p>Башка сөз жазып же фильтрлерди тазалап көрүңүз.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(dish => `
        <article class="food-card">

            <div class="food-image">

                <img
                    src="${dish.image}"
                    alt="${dish.name}"
                    loading="lazy"
                >

                <button
                    class="favorite-btn ${favorites.includes(dish.id) ? "active" : ""}"
                    onclick="toggleFavorite(${dish.id})"
                    aria-label="Сүйүктүүлөргө кошуу"
                >
                    ${favorites.includes(dish.id) ? "♥" : "♡"}
                </button>

            </div>

            <div class="food-content">

                <h3>${dish.name}</h3>

                <p class="food-description">
                    ${dish.description}
                </p>

                <div class="food-tags">
                    ${dish.tags.slice(0, 3).map(tag => `
                        <span class="food-tag">${tag}</span>
                    `).join("")}
                </div>

                <div class="food-bottom">

                    <span class="food-price">
                        ${dish.price} сом
                    </span>

                    <button
                        class="add-cart"
                        onclick="addToCart(${dish.id})"
                    >
                        <i class="fa-solid fa-plus"></i>
                        Себетке
                    </button>

                </div>

            </div>

        </article>
    `).join("");

}


/* =====================================
   SEARCH
===================================== */

document.getElementById("searchInput")
    .addEventListener("input", renderMenu);

document.getElementById("searchButton")
    .addEventListener("click", renderMenu);


/* =====================================
   CATEGORY FILTER
===================================== */

function filterCategory(category) {

    currentCategory = category;

    document.querySelectorAll(".category-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    renderMenu();
}

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {
        filterCategory(button.dataset.category);
    });

});


/* =====================================
   TASTE FILTER
===================================== */

document.querySelectorAll(".taste-filter").forEach(input => {

    input.addEventListener("change", renderMenu);

});


document.getElementById("resetFilters")
    .addEventListener("click", () => {

        document.getElementById("searchInput").value = "";

        document.querySelectorAll(".taste-filter")
            .forEach(input => input.checked = false);

        filterCategory("Баары");

        notify("Бардык тандоолор тазаланды");

    });


/* =====================================
   FAVORITES
===================================== */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

        notify("Сүйүктүүлөрдөн алынды");

    } else {

        favorites.push(id);

        notify("❤️ Сүйүктүүлөргө кошулду");

    }

    saveData();

    renderMenu();
    renderFavorites();

}


function renderFavorites() {

    const grid = document.getElementById("favoritesGrid");

    if (!grid) return;

    const favoriteDishes = dishes.filter(
        dish => favorites.includes(dish.id)
    );

    if (!favoriteDishes.length) {

        grid.innerHTML = `
            <div class="empty-message">
                <h3>♡ Азырынча бош</h3>
                <p>Өзүңүзгө жаккан тамактарды жүрөкчө менен белгилеңиз.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML = favoriteDishes.map(dish => `

        <article class="food-card">

            <div class="food-image">

                <img src="${dish.image}" alt="${dish.name}">

                <button
                    class="favorite-btn active"
                    onclick="toggleFavorite(${dish.id})"
                >
                    ♥
                </button>

            </div>

            <div class="food-content">

                <h3>${dish.name}</h3>

                <p class="food-description">
                    ${dish.description}
                </p>

                <div class="food-bottom">

                    <span class="food-price">
                        ${dish.price} сом
                    </span>

                    <button
                        class="add-cart"
                        onclick="addToCart(${dish.id})"
                    >
                        Себетке
                    </button>

                </div>

            </div>

        </article>

    `).join("");

}


function showFavorites() {

    renderFavorites();

    document.getElementById("favorites")
        .scrollIntoView({ behavior: "smooth" });

}


/* =====================================
   CART
===================================== */

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveData();
    updateCartCount();

    notify("🛒 Себетке кошулду!");

}


function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent = count;

}


function openCart() {

    renderCart();

    document.getElementById("cartModal")
        .classList.add("show");

}


function closeCart() {

    document.getElementById("cartModal")
        .classList.remove("show");

}


function renderCart() {

    const box = document.getElementById("cartItems");

    let total = 0;

    if (!cart.length) {

        box.innerHTML = `
            <div class="empty-message">
                <h3>Себетиңиз бош 🛒</h3>
                <p>Менюдан өзүңүзгө жаккан тамакты тандаңыз.</p>
            </div>
        `;

        document.getElementById("cartTotal").textContent = "0 сом";

        return;

    }

    box.innerHTML = cart.map(item => {

        const dish = dishes.find(d => d.id === item.id);

        if (!dish) return "";

        const sum = dish.price * item.quantity;

        total += sum;

        return `

            <div class="cart-row">

                <div>
                    <strong>${dish.name}</strong>
                    <p>${dish.price} сом</p>
                </div>

                <div class="cart-controls">

                    <button onclick="changeQuantity(${dish.id}, -1)">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${dish.id}, 1)">
                        +
                    </button>

                </div>

                <strong>${sum} сом</strong>

            </div>

        `;

    }).join("");

    document.getElementById("cartTotal").textContent =
        total + " сом";

}


function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== id);

    }

    saveData();

    updateCartCount();

    renderCart();

}


/* =====================================
   CHECKOUT - WHATSAPP
===================================== */

function checkout() {

    if (!cart.length) {

        notify("Себетиңиз бош!");

        return;

    }

    let total = 0;

    let message = "Саламатсызбы! BILAL ресторанынан буйрутма бергим келет:%0A%0A";

    cart.forEach(item => {

        const dish = dishes.find(d => d.id === item.id);

        if (!dish) return;

        const sum = dish.price * item.quantity;

        total += sum;

        message +=
            encodeURIComponent(
                dish.name + " × " + item.quantity +
                " = " + sum + " сом"
            ) + "%0A";

    });

    message += "%0AЖалпы сумма: " + total + " сом";

    const phone = "996555822428";

    const url = "https://wa.me/" + phone + "?text=" + message;

    window.open(url, "_blank");

}


/* =====================================
   LOGIN / REGISTER DEMO
===================================== */

function openLogin() {

    document.getElementById("loginModal")
        .classList.add("show");

}


function closeLogin() {

    document.getElementById("loginModal")
        .classList.remove("show");

}


document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("userName").value.trim();

        const email = document.getElementById("userEmail").value.trim();

        const password = document.getElementById("userPassword").value;

        if (!name || !email || password.length < 6) {

            notify("Сыр сөз кеминде 6 белгиден турушу керек");

            return;

        }

        const user = {
            name: name,
            email: email
        };

        localStorage.setItem("bilalUser", JSON.stringify(user));

        notify("Кош келиңиз, " + name + "!");

        closeLogin();

        this.reset();

    });


/* =====================================
   MOBILE MENU
===================================== */

function toggleMobileMenu() {

    document.getElementById("mobileNavigation")
        .classList.toggle("show");

}

document.querySelectorAll(".mobile-navigation a")
    .forEach(link => {

        link.addEventListener("click", () => {

            document.getElementById("mobileNavigation")
                .classList.remove("show");

        });

    });


/* =====================================
   NEWSLETTER
===================================== */

document.getElementById("newsletterButton")
    .addEventListener("click", () => {

        const email = document.getElementById("newsletterEmail").value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            notify("Email дарегиңизди туура жазыңыз");

            return;

        }

        notify("Рахмат! Катталдыңыз.");

        document.getElementById("newsletterEmail").value = "";

    });


/* =====================================
   MODAL CLOSE
===================================== */

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("show");

        }

    });

});


/* =====================================
   INITIALIZE
===================================== */

renderMenu();

renderFavorites();

updateCartCount();

renderCart();

console.log("BILAL RESTAURANT ишке даяр!");

д