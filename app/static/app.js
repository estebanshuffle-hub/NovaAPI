const API_URL = "/users";

const form = document.getElementById("user-form");
const userIdInput = document.getElementById("user-id");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const activeInput = document.getElementById("active");

const tableBody = document.getElementById("users-table");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search");

const totalUsersElement = document.getElementById("total-users");
const activeUsersElement = document.getElementById("active-users");

const formTitle = document.getElementById("form-title");
const formMessage = document.getElementById("form-message");
const cancelButton = document.getElementById("cancel-button");

let users = [];

async function loadUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("No se pudieron cargar los usuarios.");
        }

        users = await response.json();

        renderUsers(users);
        updateStats();
    } catch (error) {
        showMessage(error.message, "error");
    }
}

function renderUsers(userList) {
    tableBody.innerHTML = "";

    if (userList.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    userList.forEach((user) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.id}</td>

            <td>
                <div class="user-info">
                    <strong>${escapeHtml(user.name)}</strong>
                    <span>${escapeHtml(user.email)}</span>
                </div>
            </td>

            <td>${user.age}</td>

            <td>
                <span class="status ${user.active ? "active" : "inactive"}">
                    ${user.active ? "Activo" : "Inactivo"}
                </span>
            </td>

            <td>
                <div class="actions">
                    <button
                        class="action-button edit-button"
                        onclick="editUser(${user.id})"
                    >
                        Editar
                    </button>

                    <button
                        class="action-button delete-button"
                        onclick="deleteUser(${user.id})"
                    >
                        Eliminar
                    </button>
                </div>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function updateStats() {
    totalUsersElement.textContent = users.length;

    const activeUsers = users.filter((user) => user.active).length;
    activeUsersElement.textContent = activeUsers;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        active: activeInput.checked
    };

    const userId = userIdInput.value;
    const editing = Boolean(userId);

    const endpoint = editing
        ? `${API_URL}/${userId}`
        : API_URL;

    const method = editing ? "PUT" : "POST";

    try {
        const response = await fetch(endpoint, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(getErrorMessage(data));
        }

        showMessage(
            editing
                ? "Usuario actualizado correctamente."
                : "Usuario registrado correctamente.",
            "success"
        );

        resetForm();
        await loadUsers();
    } catch (error) {
        showMessage(error.message, "error");
    }
});

function editUser(userId) {
    const user = users.find((item) => item.id === userId);

    if (!user) {
        return;
    }

    userIdInput.value = user.id;
    nameInput.value = user.name;
    emailInput.value = user.email;
    ageInput.value = user.age;
    activeInput.checked = user.active;

    formTitle.textContent = "Editar usuario";
    cancelButton.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteUser(userId) {
    const user = users.find((item) => item.id === userId);

    const confirmed = confirm(
        `¿Deseas eliminar a ${user?.name ?? "este usuario"}?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${userId}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(getErrorMessage(data));
        }

        showMessage("Usuario eliminado correctamente.", "success");

        if (userIdInput.value === String(userId)) {
            resetForm();
        }

        await loadUsers();
    } catch (error) {
        showMessage(error.message, "error");
    }
}

cancelButton.addEventListener("click", () => {
    resetForm();
    showMessage("", "");
});

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredUsers = users.filter((user) => {
        return (
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            String(user.id).includes(searchTerm)
        );
    });

    renderUsers(filteredUsers);
});

function resetForm() {
    form.reset();

    userIdInput.value = "";
    activeInput.checked = true;

    formTitle.textContent = "Registrar usuario";
    cancelButton.classList.add("hidden");
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message";

    if (type) {
        formMessage.classList.add(type);
    }
}

function getErrorMessage(data) {
    if (typeof data.detail === "string") {
        return data.detail;
    }

    if (Array.isArray(data.detail)) {
        return data.detail
            .map((error) => error.msg)
            .join(" ");
    }

    return "Ocurrió un error inesperado.";
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

loadUsers();