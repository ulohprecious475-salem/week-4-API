# Week 4 RESTful Todo API

A simple RESTful Todo API built with **Node.js** and **Express.js**. This project demonstrates the implementation of CRUD operations, request validation, middleware, centralized error handling, and a clean project structure.

## Features

* Create a new todo
* Retrieve all todos
* Retrieve a single todo by ID
* Update an existing todo
* Delete a todo
* Request validation using Joi
* Custom request logging middleware
* Centralized error handling
* Environment variable configuration with dotenv
* CORS enabled

---

## Tech Stack

* Node.js
* Express.js
* Joi
* dotenv
* CORS
* JavaScript

---

## Project Structure

```text
week-4-API/
│
├── middleware/
│   ├── errorHandler.js
│   ├── logger.js
│   └── validateTodo.js
│
├── routes/
│   └── todoRoutes.js
│
├── .env
├── app.js
├── package.json
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/ulohprecious475-salem/week-4-API.git
```

### Navigate into the project

```bash
cd week-4-API
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=<your-port>
```

### Start the server

```bash
npm start
```

or, if using Nodemon:

```bash
npm run dev
```

---

## API Endpoints

### Get all todos

```http
GET /todos
```

---

### Get a todo by ID

```http
GET /todos/:id
```

---

### Create a todo

```http
POST /todos
```

Example request body:

```json
{
  "title": "Complete backend assignment",
  "completed": false
}
```

---

### Update a todo

```http
PATCH /todos/:id
```

Example request body:

```json
{
  "completed": true
}
```

---

### Delete a todo

```http
DELETE /todos/:id
```

---

## Validation

Incoming requests are validated using **Joi** to ensure that the required fields are present and correctly formatted before being processed.

---

## Error Handling

The API uses centralized error-handling middleware to provide consistent and meaningful error responses across all endpoints.

---

## Future Improvements

* MongoDB integration with Mongoose
* User authentication and authorization
* API documentation with Swagger
* Unit and integration testing
* Deployment to Render or Railway
* Docker support

---

## Learning Outcomes

Through this project, I gained practical experience with:

* Building RESTful APIs
* Express.js routing
* Middleware architecture
* Request validation
* Error handling
* Environment configuration
* Writing clean and maintainable backend code

---

## Author

**Precious Joseph Uloh**

GitHub: https://github.com/ulohprecious475-salem

---

## License

This project is created for learning and educational purposes.
