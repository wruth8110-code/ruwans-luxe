
const API_URL = "http://localhost:3000";

const loginForm = document.getElementById("loginForm");
const loginScreen = document.getElementById("loginScreen");
const adminDashboard = document.getElementById("adminDashboard");
const loginMessage = document.getElementById("loginMessage");
const productForm = document.getElementById("productForm");

// SHOW DASHBOARD
function showDashboard() {
    loginScreen.style.display = "none";
    adminDashboard.style.display = "flex";
    loadProducts();
}

// ADMIN LOGIN
async function checkLogin() {
    try {
        const response = await fetch(`${API_URL}/api/admin/me`, {
            credentials: "include"
        });

        if (response.ok) {
            showDashboard();
        }
    } catch (error) {
        console.error("Backend connection failed:", error);
    }
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = document.getElementById("adminPassword").value;

    loginMessage.textContent = "Checking password...";

    try {
        const response = await fetch(`${API_URL}/api/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ password })
        });

        const result = await response.json();

        if (!response.ok) {
            loginMessage.textContent = result.message || "Login failed.";
            return;
        }

        loginForm.reset();
        loginMessage.textContent = "";
        showDashboard();

    } catch (error) {
        loginMessage.textContent = "Cannot connect to the server.";
    }
});

// LOAD PRODUCTS
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/api/admin/products`, {
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Could not load products.");
        }

        const products = await response.json();
        const table = document.getElementById("productTable");

        table.innerHTML = "";

        let totalProfit = 0;

        if (products.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="6" class="empty">
                        No products added yet.
                    </td>
                </tr>
            `;
        }

        products.forEach(product => {
            const margin =
                Number(product.selling_price) -
                Number(product.supplier_price);

            totalProfit += margin;

            const row = document.createElement("tr");

            const values = [
                product.name,
                product.category,
                product.supplier_name,
                `$${Number(product.supplier_price).toFixed(2)}`,
                `$${Number(product.selling_price).toFixed(2)}`,
                `$${margin.toFixed(2)}`
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            table.appendChild(row);
        });

        document.getElementById("totalProducts").textContent =
            products.length;

        document.getElementById("totalProfit").textContent =
            `$${totalProfit.toFixed(2)}`;

    } catch (error) {
        console.error(error);
        alert("Unable to load products. Check your backend.");
    }
}

// ADD NEW PRODUCT
productForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const product = {
        name: document.getElementById("productName").value.trim(),
        category: document.getElementById("category").value,
        supplierName: document.getElementById("supplierName").value.trim(),
        supplierPrice: Number(
            document.getElementById("supplierPrice").value
        ),
        sellingPrice: Number(
            document.getElementById("sellingPrice").value
        ),
        imageUrl: document.getElementById("imageUrl").value.trim()
    };

    if (product.sellingPrice <= product.supplierPrice) {
        alert("Selling price must be higher than supplier price.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/admin/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(product)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Could not add product.");
            return;
        }

        alert("Product added successfully!");

        productForm.reset();
        loadProducts();

    } catch (error) {
        alert("Could not connect to the backend.");
    }
});

// LOGOUT
async function logoutAdmin() {
    try {
        await fetch(`${API_URL}/api/admin/logout`, {
            method: "POST",
            credentials: "include"
        });

        location.reload();

    } catch (error) {
        alert("Logout failed.");
    }
}

// ADD LOGOUT BUTTON
const header = document.querySelector(".topbar");

const logoutButton = document.createElement("button");
logoutButton.textContent = "Logout";
logoutButton.addEventListener("click", logoutAdmin);
header.appendChild(logoutButton);

// CHECK LOGIN WHEN PAGE OPENS
checkLogin();