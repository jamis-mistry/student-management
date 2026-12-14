
const express = require('express');

const app = express();

const PORT = 3000;

// Home page
app.get('/', (req, res) => {
    res.send('<h1>Welcome to Student Management System!</h1><p>Our Node.js application is running successfully.</p>');
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'Success',
        message: 'Application is healthy!'
    });
});

// About page
app.get('/about', (req, res) => {
    res.send(`
        <h1>About Student Management System</h1>
        <p>This application is developed using Node.js and Express.</p>
        <p>It is used to demonstrate DevOps practices.</p>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
