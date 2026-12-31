
const DEFAULT_PRODUCTS = [
    { id: 1, name: "Roti Cokelat", category: "Roti", price: 12000, cabang1: 20, cabang2: 15 },
    { id: 2, name: "Croissant", category: "Pastry", price: 18000, cabang1: 12, cabang2: 8 },
    { id: 3, name: "Donat", category: "Kue", price: 8000, cabang1: 25, cabang2: 18 }
];

function getData(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch {
        return fallback;
    }
}

let products = getData("bakeryProducts", DEFAULT_PRODUCTS);
let transactions = getData("bakeryTransactions", []);
let settings = getData("bakerySettings", {
    name: "BAKERY CLOUD",
    address: "Yogyakarta",
    minimum: 5
});

function saveData() {
    localStorage.setItem("bakeryProducts", JSON.stringify(products));
    localStorage.setItem("bakeryTransactions", JSON.stringify(transactions));
    localStorage.setItem("bakerySettings", JSON.stringify(settings));
}

function rupiah(value) {
    return "Rp" + Number(value).toLocaleString("id-ID");
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    if (sessionStorage.getItem("bakeryLogin") === "true") {
        window.location.href = "index.html";
    }

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "admin" && password === "admin123") {
            sessionStorage.setItem("bakeryLogin", "true");
            window.location.href = "index.html";
        } else {
            document.getElementById("loginMessage").textContent =
                "Username atau password salah!";
        }
    });
}

// CEK LOGIN
const isDashboard = document.querySelector(".app");

if (isDashboard) {
    if (sessionStorage.getItem("bakeryLogin") !== "true") {
        window.location.href = "login.html";
    }

    initializeDashboard();
}

function initializeDashboard() {

    document.getElementById("logoutButton").addEventListener("click", () => {
        sessionStorage.removeItem("bakeryLogin");
        window.location.href = "login.html";
    });

    // NAVIGASI
    document.querySelectorAll(".nav-btn").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".nav-btn").forEach(btn =>
                btn.classList.remove("active")
            );

            document.querySelectorAll(".page").forEach(page =>
                page.classList.remove("active")
            );

            button.classList.add("active");

            const page = button.dataset.page;
            document.getElementById(page).classList.add("active");

            document.getElementById("pageTitle").textContent =
                button.textContent.trim();

            renderAll();
        });
    });

    // PRODUK
    document.getElementById("productForm").addEventListener("submit", e => {
        e.preventDefault();

        const id = document.getElementById("productId").value;
        const name = document.getElementById("productName").value.trim();
        const category = document.getElementById("productCategory").value;
        const price = Number(document.getElementById("productPrice").value);

        if (price < 0) return alert("Harga tidak boleh negatif!");

        if (id) {
            const product = products.find(p => p.id === Number(id));
            if (product) Object.assign(product, { name, category, price });
        } else {
            products.push({
                id: Date.now(),
                name,
                category,
                price,
                cabang1: 0,
                cabang2: 0
            });
        }

        saveData();
        e.target.reset();
        document.getElementById("productId").value = "";
        renderAll();
        alert("Data produk berhasil disimpan!");
    });

    document.getElementById("resetProduct").addEventListener("click", () => {
        document.getElementById("productId").value = "";
    });

    // STOK
    document.getElementById("stockForm").addEventListener("submit", e => {
        e.preventDefault();

        const id = Number(document.getElementById("stockProduct").value);
        const branch = document.getElementById("stockBranch").value;
        const amount = Number(document.getElementById("stockAmount").value);

        const product = products.find(p => p.id === id);

        if (!product || amount <= 0) {
            return alert("Data stok tidak valid!");
        }

        product[branch] += amount;

        saveData();
        e.target.reset();
        renderAll();
        alert("Stok berhasil ditambahkan!");
    });

    // TRANSAKSI
    document.getElementById("transactionForm").addEventListener("submit", e => {
        e.preventDefault();

        const id = Number(document.getElementById("transactionProduct").value);
        const branch = document.getElementById("transactionBranch").value;
        const quantity = Number(document.getElementById("transactionQuantity").value);
        const status = document.getElementById("transactionStatus").value;

        const product = products.find(p => p.id === id);

        if (!product || quantity <= 0) {
            return alert("Data transaksi tidak valid!");
        }

        if (product[branch] < quantity) {
            return alert("Stok cabang tidak mencukupi!");
        }

        product[branch] -= quantity;

        transactions.unshift({
            id: Date.now(),
            date: new Date().toLocaleString("id-ID"),
            product: product.name,
            branch,
            quantity,
            total: product.price * quantity,
            status
        });

        saveData();
        e.target.reset();
        renderAll();
        alert("Transaksi berhasil disimpan!");
    });

    // PENGATURAN
    document.getElementById("settingsForm").addEventListener("submit", e => {
        e.preventDefault();

        settings.name = document.getElementById("storeName").value;
        settings.address = document.getElementById("storeAddress").value;
        settings.minimum = Number(document.getElementById("minimumStock").value);

        saveData();
        renderAll();
        alert("Pengaturan berhasil disimpan!");
    });

    renderAll();
}

function renderAll() {
    renderProducts();
    renderStock();
    renderTransactions();
    renderDashboard();
    renderSettings();
    renderSelects();
}

function renderProducts() {
    const table = document.getElementById("productTable");

    table.innerHTML = products.map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${escapeHTML(p.category)}</td>
            <td>${rupiah(p.price)}</td>
            <td>
                <button class="btn-edit" onclick="editProduct(${p.id})">Edit</button>
                <button class="btn-danger" onclick="deleteProduct(${p.id})">Hapus</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="4">Belum ada produk.</td></tr>`;
}

function editProduct(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;

    document.getElementById("productId").value = p.id;
    document.getElementById("productName").value = p.name;
    document.getElementById("productCategory").value = p.category;
    document.getElementById("productPrice").value = p.price;

    document.querySelector('[data-page="produk"]').click();
}

function deleteProduct(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;

    if (!confirm(`Hapus produk ${p.name}?`)) return;

    products = products.filter(item => item.id !== id);
    saveData();
    renderAll();
}

function renderStock() {
    document.getElementById("stockTable").innerHTML = products.map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${p.cabang1}</td>
            <td>${p.cabang2}</td>
            <td>${p.cabang1 + p.cabang2}</td>
        </tr>
    `).join("") || `<tr><td colspan="4">Belum ada produk.</td></tr>`;

    const warnings = [];

    products.forEach(p => {
        if (p.cabang1 <= settings.minimum) {
            warnings.push(`${p.name} - Cabang 1 tersisa ${p.cabang1}`);
        }

        if (p.cabang2 <= settings.minimum) {
            warnings.push(`${p.name} - Cabang 2 tersisa ${p.cabang2}`);
        }
    });

    document.getElementById("stockWarnings").innerHTML =
        warnings.map(w => `<div class="warning">⚠️ ${escapeHTML(w)}</div>`).join("")
        || `<div class="success">Semua stok masih mencukupi.</div>`;
}

function renderTransactions() {
    document.getElementById("transactionTable").innerHTML =
        transactions.map(t => `
            <tr>
                <td>${escapeHTML(t.date)}</td>
                <td>${escapeHTML(t.product)}</td>
                <td>${t.branch === "cabang1" ? "Cabang 1" : "Cabang 2"}</td>
                <td>${t.quantity}</td>
                <td>${rupiah(t.total)}</td>
                <td>${escapeHTML(t.status)}</td>
                <td>
                    <button class="btn-danger" onclick="deleteTransaction(${t.id})">Hapus</button>
                </td>
            </tr>
        `).join("") || `<tr><td colspan="7">Belum ada transaksi.</td></tr>`;
}

function deleteTransaction(id) {
    const t = transactions.find(item => item.id === id);
    if (!t) return;

    if (!confirm("Hapus transaksi ini? Stok tidak akan dikembalikan.")) return;

    transactions = transactions.filter(item => item.id !== id);
    saveData();
    renderAll();
}

function renderDashboard() {
    const totalStock = products.reduce(
        (sum, p) => sum + p.cabang1 + p.cabang2, 0
    );

    const income = transactions
        .filter(t => t.status === "Lunas")
        .reduce((sum, t) => sum + t.total, 0);

    document.getElementById("totalProduk").textContent = products.length;
    document.getElementById("totalStok").textContent = totalStock;
    document.getElementById("totalTransaksi").textContent = transactions.length;
    document.getElementById("totalPendapatan").textContent = rupiah(income);

    const warnings = [];

    products.forEach(p => {
        if (p.cabang1 <= settings.minimum) {
            warnings.push(`${p.name} - Cabang 1: ${p.cabang1} stok`);
        }

        if (p.cabang2 <= settings.minimum) {
            warnings.push(`${p.name} - Cabang 2: ${p.cabang2} stok`);
        }
    });

    document.getElementById("dashboardWarnings").innerHTML =
        warnings.map(w => `<div class="warning">⚠️ ${escapeHTML(w)}</div>`).join("")
        || `<div class="success">Tidak ada stok menipis.</div>`;

    document.getElementById("dashboardTransactions").innerHTML =
        transactions.slice(0, 5).map(t => `
            <tr>
                <td>${escapeHTML(t.product)}</td>
                <td>${t.quantity}</td>
                <td>${rupiah(t.total)}</td>
                <td>${escapeHTML(t.status)}</td>
            </tr>
        `).join("") || `<tr><td colspan="4">Belum ada transaksi.</td></tr>`;
}

function renderSettings() {
    document.getElementById("storeName").value = settings.name;
    document.getElementById("storeAddress").value = settings.address;
    document.getElementById("minimumStock").value = settings.minimum;
}

function renderSelects() {
    const options = products.map(p =>
        `<option value="${p.id}">${escapeHTML(p.name)}</option>`
    ).join("");

    document.getElementById("stockProduct").innerHTML =
        options || `<option value="">Belum ada produk</option>`;

    document.getElementById("transactionProduct").innerHTML =
        options || `<option value="">Belum ada produk</option>`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}
