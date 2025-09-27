const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const port = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected 🚀"))
.catch(err => console.error("MongoDB connection error:", err));

// Book schema
const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    description: String,
    publishedYear: Number
});

const Book = mongoose.model('Book', bookSchema);

// CRUD routes

// Create
app.post('/books', async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.json(newBook);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read all
app.get('/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read by ID
app.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update
app.put('/books/:id', async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedBook);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete
app.delete('/books/:id', async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: 'Book deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Search
app.get('/search', async (req, res) => {
    try {
        const books = await Book.find({
            title: { $regex: req.query.query, $options: 'i' }
        });
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
app.listen(port, () => console.log(`Server running at port ${port}`));
