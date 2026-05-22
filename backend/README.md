# Task Management RESTful API

A robust RESTful API built with Node.js, Express, and MongoDB for managing tasks. This project was completed as part of Task 1 of the Alfido Tech Internship.

## Features
- Full CRUD operations (Create, Read, Update, Delete)
- Mongoose Schema validation
- Environment variable configuration
- Standardized JSON error responses
- Health check and root endpoints

## Technologies Used
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL Database (via MongoDB Atlas)
- **Mongoose**: ODM for MongoDB
- **Dotenv**: Environment variable management
- **CORS**: Cross-Origin Resource Sharing

## Getting Started

### Prerequisites
- Node.js installed on your machine
- A MongoDB connection string (Local or MongoDB Atlas)

### Installation
1. Clone the repository or extract the files.
2. Navigate to the `task-api` directory:
   ```bash
   cd task-api
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Configuration
1. Create a `.env` file in the root directory (use `.env.example` as a template).
2. Add your `PORT` and `MONGODB_URI`.

### Running the App
- **Start Server**: `npm start`
- **Development Mode**: `npm run dev`

The server will run on `http://localhost:5000` by default.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root message |
| GET | `/health` | Server health check |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task by ID (Full) |
| PATCH | `/api/tasks/:id` | Update a task by ID (Partial) |
| DELETE | `/api/tasks/:id` | Delete a task by ID |

## Sample Request (POST)
```json
{
  "title": "Complete Internship Task 1",
  "completed": false
}
```
