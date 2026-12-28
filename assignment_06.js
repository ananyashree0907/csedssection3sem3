
const express = require('express');
const app = express();

const PORT = 3001;

// Middleware to check URL and Method
app.use((req, res, next) => {
    console.log("URL:", req.url);
    console.log("Method:", req.method);

    next();
});

// GET route
app.get('/home', (req, res) => {
    res.send("Welcome to Home Page");
});

// POST route
app.post('/user', (req, res) => {
    res.send("User created successfully");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
