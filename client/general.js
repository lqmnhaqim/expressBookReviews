// general.js - Node.js client using Axios with async/await and promise callbacks
// Task 11: retrieve all books and their details by author, title and ISBN.
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// 1) Async/await: all books
async function getAllBooks() {
    const response = await axios.get(`${BASE_URL}/`);
    return response.data;
}

// 2) Async/await: a book by ISBN
async function getBookByISBN(isbn) {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    return response.data;
}

// 3) Promise callbacks: books by author
function getBooksByAuthor(author) {
    return axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`)
        .then((response) => response.data)
        .catch((error) => console.error('Error fetching by author:', error.message));
}

// 4) Promise callbacks: books by title
function getBooksByTitle(title) {
    return axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`)
        .then((response) => response.data)
        .catch((error) => console.error('Error fetching by title:', error.message));
}

// demonstration
(async () => {
    console.log('--- all books ---');
    console.log(await getAllBooks());

    console.log('--- book ISBN 1 ---');
    console.log(await getBookByISBN(1));

    console.log('--- books by Jane Austen ---');
    console.log(await getBooksByAuthor('Jane Austen'));

    console.log('--- books titled Fairy tales ---');
    console.log(await getBooksByTitle('Fairy tales'));
})();

module.exports = { getAllBooks, getBookByISBN, getBooksByAuthor, getBooksByTitle };
