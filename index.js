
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

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
