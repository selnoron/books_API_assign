# Books API Assignment 1

A backend project built with Node.js and Express. The API provides basic CRUD operations and stores data in a JSON file.

Description

The API works with books objects.
Each book has:

`id` — unique index
`name` — book title

All data is stored in `data.json`, so it is saved even after the server restarts.

Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

Run the server

```bash
node server.js
```

The server will run at:

```
http://localhost:3000
```

Demo routes

`GET /` — check if server is running
`GET /hello` — test JSON response
`GET /time` — current server time
`GET /status` — server status

Books API

Get all books

```
GET /books
```

Add a new book

```
POST /books
```

Update a book

```
PUT /books/:id
```

Delete a book

```
DELETE /books/:id
```

Testing

All routes were tested using **Postman**:

GET — get all books
POST — add a book
PUT — update a book
DELETE — delete a book

Technologies

* Node.js
* Express
* JSON file storage
