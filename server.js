// server.js

const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files (like your index.html) from the current directory
app.use(express.static(path.join(__dirname)));

// Define a route for the home page
app.get('/', (req, res) => {
    // Send the index.html file when the user visits the root URL
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`\nServer is running at http://localhost:${port}`);
    console.log('Open this link on your mobile phone to test location tracking.');
});