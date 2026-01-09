// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (CSS, Images, HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Main Route - Serving the Landing Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mock API Route for "Add to Cart" (Full Stack Feature)
app.post('/api/cart', (req, res) => {
    // In a real app, this would save to MongoDB
    res.json({ message: "Item added to cart successfully", status: "success" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Selling Sustainable Mugs on Port ${PORT}...`);
});