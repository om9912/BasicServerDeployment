// app.js
const express = require('express');
const app = express();

// Use environment variable PORT or default 3000
const PORT = process.env.PORT || 3000;

// Route: Home
app.get('/', (req, res) => {
    res.send("Application Deployed Successfully");
});

// Route: Status
app.get('/status', (req, res) => {
    res.json({
        status: "running",
        environment: "production"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});