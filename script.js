let students = [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value
    };

    if (editIndex === -1) {
        students.push(student);       // CREATE
    } else {
        students[editIndex] = student; // UPDATE
        editIndex = -1;
    }

    form.reset();
    displayStudents();
});

function displayStudents() {
    list.innerHTML = "";

    students.forEach((student, index) => {
        list.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="editStudent(${index})">
                    Edit
                </button>

                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function editStudent(index) {
    document.getElementById("name").value =
        students[index].name;

    document.getElementById("age").value =
        students[index].age;

    document.getElementById("course").value =
        students[index].course;

    document.getElementById("email").value =
        students[index].email;

    editIndex = index;
}

function deleteStudent(index) {
    students.splice(index, 1); // DELETE
    displayStudents();
}