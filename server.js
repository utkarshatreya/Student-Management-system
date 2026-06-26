const bcrypt = require("bcrypt");
const express = require("express");

const app = express();

app.use(express.json());

// Student Data
let students = [
    {
        id: 1,
        name: "Utkarsh",
        age: 24,
        course: "B.Tech"
    }
];


// Home Route
app.get("/", (req, res) => {
    res.json({
        project: "Student Management System",
        developer: "Utkarsh"
    });
});


// GET All Students
app.get("/students", (req, res) => {
    res.json(students);
});


// CREATE Student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});


// GET Student By ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});


// UPDATE Student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;

    res.json(student);
});


// DELETE Student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.json({
        message: "Student deleted successfully"
    });
});

app.get("/encrypt-passwords", async (req, res) => {

    let passwords = [
        "pass1",
        "pass2",
        "pass3",
        "pass4",
        "pass5",
        "pass6",
        "pass7",
        "pass8",
        "pass9",
        "pass10"
    ];

    let encryptedPasswords = [];

    for (let password of passwords) {
        const hash = await bcrypt.hash(password, 10);
        encryptedPasswords.push(hash);
    }

    res.json(encryptedPasswords);
});
// Start Server
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});