function updateView() {
    let data = getStudents();

    let result = "";

    data.forEach((s, index) => {
        result += `
        <p>
        ${index + 1}. ${s.name} - ${s.course}
        <button onclick="handleEdit(${index})">Edit</button>
        <button onclick="handleDelete(${index})">Delete</button>
        </p>
        `;
    });

    document.getElementById("output").innerHTML = result;
}