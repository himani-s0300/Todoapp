
# To-Do List REST API

## 1. Project Description

The To-Do List REST API is a backend application developed to manage tasks. It allows users to create, view, update, and delete tasks using HTTP requests.

The application is developed using Node.js, Express.js, and MongoDB. Mongoose is used to connect and interact with the database.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman
- Visual Studio Code

## 3. Project Structure

```text
server/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## 4. Installation and Setup

### Step 1: Install Node.js

Download and install Node.js from:

https://nodejs.org/

### Step 2: Open the Project

Open the project folder in Visual Studio Code.

Open the terminal inside the server folder.

### Step 3: Install Dependencies

Run the following command:

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server folder.

Add the following configuration:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/TaskDB
```

### Step 5: Start MongoDB

Make sure MongoDB is installed and running on your computer.

The application uses the `TaskDB` database and the `tasks` collection.

### Step 6: Run the Server

Start the development server using:

```bash
npm run dev
```

The server will run at:

http://localhost:5001

## 5. Database Schema

The application uses a Task model with the following fields:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated task ID |
| title | String | Task title (required) |
| description | String | Task description |
| isCompleted | Boolean | Task completion status |
| dueDate | Date | Task deadline |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last update date |

The `createdAt` and `updatedAt` fields are automatically managed by Mongoose timestamps.

## 6. API Endpoints

Base URL:

`http://localhost:5001/api/tasks`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks?completed=true | Retrieve completed tasks |
| GET | /api/tasks?completed=false | Retrieve incomplete tasks |
| GET | /api/tasks/:id | Retrieve a task by ID |
| PUT | /api/tasks/:id | Update a task |
| PATCH | /api/tasks/:id | Partially update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 7. Example API Requests

### Create a Task (POST)

Endpoint:

`POST /api/tasks`

Request Body:

```json
{
  "title": "Complete REST API assignment",
  "description": "Finish my To-Do List backend project",
  "isCompleted": false,
  "dueDate": "2026-12-20"
}
```

### Update a Task (PATCH)

Endpoint:

`PATCH /api/tasks/:id`

Request Body:

```json
{
  "title": "Complete REST API assignment - Updated",
  "isCompleted": true
}
```

### Delete a Task (DELETE)

Endpoint:

`DELETE /api/tasks/:id`

Replace `:id` with the actual task ID.

## 8. HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Task created successfully |
| 400 | Invalid request or validation error |
| 404 | Requested task or route not found |
| 500 | Internal server error |

## 9. Error Handling

The application includes error-handling middleware to manage errors and return appropriate HTTP status codes.

It handles situations such as:

- Invalid request data.
- Missing required task information.
- Task not found.
- Invalid routes.
- Internal server errors.

## 10. API Testing

The API endpoints are tested using Postman.

The following operations are tested:

- Creating a new task.
- Retrieving all tasks.
- Filtering completed and incomplete tasks.
- Retrieving a task by ID.
- Updating a task using PUT.
- Updating a task using PATCH.
- Deleting a task.
- Testing invalid requests (400 Bad Request).
- Testing unavailable tasks (404 Not Found).

## 11. Author

**Project Name:** To-Do List REST API

**Database:** MongoDB

**Backend:** Node.js and Express.js
