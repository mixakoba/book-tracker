const express = require('express');
const router = express.Router();

let books = [];

router.get('/', (req, res) => {
    res.render('index', { books });
});

router.post('/add', (req, res) => {
    const { title, author, status } = req.body;

    // validation
    if (!title || !author) {
        return res.send("სათაური და ავტორი სავალდებულოა");
    }

    const newBook = {
        id: Date.now(),
        title,
        author,
        status
    };

    books.push(newBook);

    res.redirect('/');
});

router.post('/delete', (req, res) => {
    const { id } = req.body;

    books = books.filter(book => book.id != id);

    res.redirect('/');
});

module.exports = router;
