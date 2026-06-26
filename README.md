# ALAB 319.5.1 – Working with Mongoose

## Description

This project demonstrates how to use Mongoose with MongoDB Atlas in an Express application. It refactors a MongoDB application to use Mongoose models and routes for managing grade records.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- method-override

## Project Structure

```
alab-319-5-1-mongoose-grades/
│
├── models/
│   └── Grade.js
│
├── routes/
│   └── grades.js
│
├── .env
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```text
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

4. Start the application:

```bash
npm run dev
```

## API Endpoints

### GET /grades

Returns all grade records.

### POST /grades

Creates a new grade record.

Example JSON:

```json
{
  "learner_id": 101,
  "class_id": 319,
  "scores": [
    {
      "type": "homework",
      "score": 95
    },
    {
      "type": "exam",
      "score": 88
    }
  ]
}
```

## Author

Rakesh Kumar

## Course

Per Scholas Software Engineering

