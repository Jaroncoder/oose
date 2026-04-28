let selectedIndex = -1;

// LOGIN
function handleLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (validateUser(username, password)) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "add.html";
    } else {
        document.getElementById("error").innerText = "Invalid Credentials";
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

// CREATE
function handleAdd() {
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if (name === "" || course === "") {
        alert("Enter all fields");
        return;
    }

    addStudent({ name, course });
    alert("Record Added");
    clearFields();
}

// DELETE
function handleDelete(index) {
    deleteStudent(index);
    updateView();
}

// EDIT
function handleEdit(index) {
    let data = getStudents();

    document.getElementById("name").value = data[index].name;
    document.getElementById("course").value = data[index].course;

    selectedIndex = index;
}

// UPDATE
function handleUpdate() {
    if (selectedIndex === -1) {
        alert("Select a record to update");
        return;
    }

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    updateStudent(selectedIndex, { name, course });

    selectedIndex = -1;
    updateView();
    clearFields();
}

// CLEAR
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
}

// Expose handlers for inline `onclick` attributes (ensure globals)
window.handleLogin = handleLogin;
window.logout = logout;
window.handleAdd = handleAdd;
window.handleDelete = handleDelete;
window.handleEdit = handleEdit;
window.handleUpdate = handleUpdate;
window.clearFields = clearFields;