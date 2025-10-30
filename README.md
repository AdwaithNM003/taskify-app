# 📝 Taskify - Modern Task Management Application

A full-stack task management application built with Node.js, Express, MongoDB, and vanilla JavaScript. Taskify helps users organize their tasks with features like task creation, status tracking, filtering, and sorting.

![Taskify Screenshot](screenshots/taskify-dashboard.png)

## ✨ Features

### User Management
- 👤 User registration and authentication
- 🔑 JWT-based authentication
- 🔒 Secure password hashing with bcrypt

### Task Management
- ✏️ Create, read, update, and delete tasks
- 📊 Task status tracking (Pending/In Progress/Done)
- ⭐ Priority levels (High/Medium/Low)
- 🔍 Filter tasks by status and priority
- 📋 Sort tasks by creation date, priority, status, or title
- 🔄 Real-time task list updates

## 🚀 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

### Frontend
- Vanilla JavaScript
- HTML5
- CSS3
- Fetch API for HTTP requests

## 📦 Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/taskify.git
cd taskify
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a .env file in the root directory:
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
UPLOAD_DIR=uploads
\`\`\`

4. Start the server:
\`\`\`bash
# Development mode
npm run dev

# Production mode
npm start
\`\`\`

5. Open http://localhost:5000 in your browser

## 🔧 Configuration

### Environment Variables
- \`PORT\`: Server port (default: 5000)
- \`MONGO_URI\`: MongoDB connection string
- \`JWT_SECRET\`: Secret key for JWT token generation
- \`JWT_EXPIRES_IN\`: JWT token expiration time
- \`UPLOAD_DIR\`: Directory for file uploads

## 📚 API Documentation

### Authentication Endpoints

#### Register User
- **POST** \`/api/users/register\`
- Body:
\`\`\`json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
\`\`\`

#### Login User
- **POST** \`/api/users/login\`
- Body:
\`\`\`json
{
  "email": "string",
  "password": "string"
}
\`\`\`

### Task Endpoints

#### Get All Tasks
- **GET** \`/api/tasks\`
- Headers: \`Authorization: Bearer {token}\`
- Query Parameters:
  - \`sortBy\`: createdAt|priority|status|title
  - \`order\`: asc|desc
  - \`status\`: pending|in-progress|done
  - \`priority\`: high|medium|low

#### Create Task
- **POST** \`/api/tasks\`
- Headers: \`Authorization: Bearer {token}\`
- Body:
\`\`\`json
{
  "title": "string",
  "status": "pending|in-progress|done",
  "priority": "high|medium|low"
}
\`\`\`

#### Update Task
- **PUT** \`/api/tasks/:id\`
- Headers: \`Authorization: Bearer {token}\`
- Body: Same as Create Task

#### Delete Task
- **DELETE** \`/api/tasks/:id\`
- Headers: \`Authorization: Bearer {token}\`

## 🎯 Usage Examples

### Registration and Login
1. Click "Register here" on the login page
2. Fill in your details and click Register
3. You'll be automatically logged in and redirected to tasks

### Managing Tasks
1. Add a task using the input field at the top
2. Use the filter dropdowns to filter by status/priority
3. Click column headers or use the sort dropdown to sort tasks
4. Click the task checkbox to mark as complete
5. Use the delete button to remove tasks

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- MongoDB injection prevention
- XSS protection
- CORS enabled for security

## 📱 Responsive Design

The application is fully responsive and works on:
- 💻 Desktop browsers
- 📱 Mobile devices
- 📲 Tablets

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: \`git checkout -b feature/AmazingFeature\`
3. Commit your changes: \`git commit -m 'Add some AmazingFeature'\`
4. Push to the branch: \`git push origin feature/AmazingFeature\`
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- MongoDB for the database
- Express.js team
- Node.js community