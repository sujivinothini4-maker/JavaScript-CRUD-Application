
// Get HTML elements
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");

// Get saved data from Local Storage
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editIndex = -1;

// READ - Display student records
function displayStudents() {

    studentList.innerHTML = "";

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="edit"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

// CREATE - Add new student
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: nameInput.value,
        email: emailInput.value,
        course: courseInput.value
    };

    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;
        editIndex = -1;

        submitBtn.textContent = "Add Student";
    }

    saveData();
    displayStudents();

    form.reset();
});

// UPDATE - Edit student
function editStudent(index) {

    nameInput.value = students[index].name;
    emailInput.value = students[index].email;
    courseInput.value = students[index].course;

    editIndex = index;

    submitBtn.textContent = "Update Student";
}

// DELETE - Remove student
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete?")) {

        students.splice(index, 1);

        saveData();
        displayStudents();
    }
}

// SAVE DATA IN LOCAL STORAGE
function saveData() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display saved records when page loads
displayStudents();