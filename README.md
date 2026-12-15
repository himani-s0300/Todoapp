# To-Do List Application

## 1. Project Description

The To-Do List Application is a full-stack web application that helps users manage their daily tasks. Users can create an account, log in, add tasks, view their tasks, update task details, mark tasks as completed, and delete tasks.

The application uses React for the frontend and Node.js, Express.js, and MongoDB for the backend. JWT authentication is used to protect user accounts and task information.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

### Development and Testing Tools
- Visual Studio Code
- Postman
- Git and GitHub

## 3. Project Structure

```text
TodoApp/
│
├── Server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── index.html
│
└── README.md
```

## 4. Installation and Setup

### Step 1: Install Node.js

Download and install Node.js from:

https://nodejs.org/

### Step 2: Open the Project

Open the `TodoApp` folder in Visual Studio Code.

### Step 3: Install Backend Dependencies

Open a terminal and run:

```bash
cd Server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `Server` folder.

Add the following variables using your own MongoDB connection string and a private JWT secret:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

Do not upload your actual `.env` file or secret values to GitHub.

### Step 5: Configure MongoDB

The application uses MongoDB to store user accounts and tasks.

Make sure your MongoDB database is available and that your connection string is correctly configured in the `.env` file.

### Step 6: Start the Backend Server

From the `Server` folder, run:

```bash
npm run dev
```

The backend server runs at:

http://localhost:5001

### Step 7: Install Frontend Dependencies

Open another terminal and run:

```bash
cd frontend
npm install
```

### Step 8: Start the Frontend

From the `frontend` folder, run:

```bash
npm run dev
```

Open the frontend application at:

http://localhost:5173

## 5. Authentication Features

The application provides:

- User registration.
- User login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected dashboard access.
- Bearer token authentication for task requests.

The authentication token is stored in React memory while the application is running.

## 6. Task Management Features

Users can:

- Create new tasks.
- View their tasks.
- Edit task details.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Set task due dates.
- Select task priorities: Low, Medium, and High.
- Search and filter tasks.
- Sort tasks by different options.
- View task progress and summaries.

## 7. Task Database Model

The Task model includes the following fields:

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated task ID |
| title | String | Required task title |
| description | String | Optional task description |
| isCompleted | Boolean | Task completion status |
| dueDate | Date | Optional task deadline |
| priority | String | Low, Medium, or High |
| user | ObjectId | Reference to the task owner |
| createdAt | Date | Task creation date |
| updatedAt | Date | Last update date |

Mongoose automatically manages the `createdAt` and `updatedAt` fields using timestamps.

## 8. API Endpoints

Base URL:

`http://localhost:5001/api`

### Authentication Routes

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a new user |
| POST | /auth/login | Log in an existing user |

### Task Routes

Task routes require a valid JWT Bearer token.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /tasks | Create a new task |
| GET | /tasks | Retrieve the user's tasks |
| GET | /tasks/:id | Retrieve a task by ID |
| PUT | /tasks/:id | Update a task |
| PATCH | /tasks/:id | Partially update a task |
| DELETE | /tasks/:id | Delete a task |

## 9. Example API Request

### Create a Task

Method: `POST`

Endpoint:

`http://localhost:5001/api/tasks`

Authorization:

`Bearer YOUR_JWT_TOKEN`

Request Body:

```json
{
  "title": "Complete assignment",
  "description": "Finish the To-Do List project",
  "isCompleted": false,
  "dueDate": "2026-12-20",
  "priority": "High"
}
```

## 10. Error Handling and Validation

The application includes request validation and error handling.

It handles situations such as:

- Missing required task information.
- Invalid task data.
- Invalid or missing authentication tokens.
- Tasks that cannot be found.
- Unauthorized requests.
- Server errors.

The frontend also displays loading indicators and error or success messages when communicating with the backend.

## 11. Testing

Postman is used to test the backend API.

The testing includes:

- User registration and login.
- Creating tasks.
- Retrieving tasks.
- Updating task information.
- Marking tasks as completed.
- Deleting tasks.
- Testing invalid requests.
- Testing authentication and protected routes.

The frontend is also tested to make sure users can successfully manage their tasks.

## 12. Security

- Passwords are hashed using bcrypt.
- JWT authentication protects task routes.
- Users can access only their own tasks.
- Environment variables are used for sensitive configuration.
- The `.env` file should not be uploaded to GitHub.

## 13. Author

**Project Name:** To-Do List Application

**Frontend:** React.js

**Backend:** Node.js and Express.js

**Database:** MongoDB