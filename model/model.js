// ===== LOGIN MODEL =====
let user = {
    username: "admin",
    password: "1234"
};

function validateUser(username, password) {
    return username === user.username && password === user.password;
}

// ===== DATA MODEL =====
let students = JSON.parse(localStorage.getItem("students")) || [];

function save() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent(student) {
    students.push(student);
    save();
}

function getStudents() {
    return students;
}

function deleteStudent(index) {
    students.splice(index, 1);
    save();
}

function updateStudent(index, updatedStudent) {
    students[index] = updatedStudent;
    save();
}