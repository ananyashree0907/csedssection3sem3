
const express = require("express");

const app = express();

app.use(express.json());

// Student data
let students = [
    { id: 1, name: "Ananya", branch: "CSE", semester: 3 },
    { id: 2, name: "Rahul", branch: "IT", semester: 3 },
    { id: 3, name: "Priya", branch: "CSE", semester: 3 }
];

// 1. CREATE - Add a new student
app.post("/students", (req, res) => {
    const newStudent = req.body;

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 2. READ - Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// READ - Get student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// 3. UPDATE - Update student details
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.branch = req.body.branch;
    student.semester = req.body.semester;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});

// 4. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
