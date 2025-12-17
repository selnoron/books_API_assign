const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_PATH = path.join(__dirname, 'data.json');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

app.get('/time', (req, res) => {
  res.json({ time: new Date().toISOString() });
});

app.get('/status', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

function readData() {
  const data = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

app.get('/books', (req, res) => {
  const data = readData();
  res.json(data.books);
});

app.post('/books', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const data = readData();
  const newBook = {
    id: Date.now(),
    name
  };

  data.books.push(newBook);
  writeData(data);

  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const data = readData();
  const book = data.books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  book.name = name || book.name;
  writeData(data);

  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const data = readData();
  const index = data.books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  data.books.splice(index, 1);
  writeData(data);

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
