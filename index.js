const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World! Welcome to my SDM Technology Internship.');
});

app.get('/about', (req, res) => {
    res.send('This application is developed using Node.js and Express.js.');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});