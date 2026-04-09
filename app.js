const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true}));

let students = [{ id: 1, name: "John", status: "Placed" }];

// Route: Get Students (Async/Await simulation)
app.get('/students', async (req, res) => {
    try {
        const data = await Promise.resolve(students); // Simulating DB fetch
        res.json(data);
    } catch (err) {
        res.status(500).send("Error fetching data");
    }
});

// Route: Add Student
app.post('/add', async (req, res) => {
    try {
        const student = req.body;
        console.log(student); // This helps you see if data is arriving in the terminal
        res.status(200).send("Student added successfully!");
    } catch (error) {
        res.status(500).send("Server Error");
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));