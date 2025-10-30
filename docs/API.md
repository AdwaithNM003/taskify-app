# Taskify API Documentation

## Base URL
All API endpoints are prefixed with: `http://localhost:5000/api`

## Authentication
Taskify uses JWT (JSON Web Tokens) for authentication. After logging in or registering, you'll receive a token that should be included in subsequent requests.

### Include the token in requests:
```javascript
headers: {
  'Authorization': 'Bearer your_jwt_token_here'
}
```

## Endpoints

### Users

#### Register New User
- **URL**: `/users/register`
- **Method**: `POST`
- **Auth Required**: No
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```
- **Success Response**: `201 Created`
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "jwt_token_here"
}
```
- **Error Response**: `400 Bad Request`
```json
{
  "message": "User already exists"
}
```

#### Login User
- **URL**: `/users/login`
- **Method**: `POST`
- **Auth Required**: No
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```
- **Success Response**: `200 OK`
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "jwt_token_here"
}
```
- **Error Response**: `401 Unauthorized`
```json
{
  "message": "Invalid credentials"
}
```

### Tasks

#### Get All Tasks
- **URL**: `/tasks`
- **Method**: `GET`
- **Auth Required**: Yes
- **Query Parameters**:
  - `sortBy`: Field to sort by (createdAt, priority, status, title)
  - `order`: Sort order (asc, desc)
  - `status`: Filter by status (pending, in-progress, done)
  - `priority`: Filter by priority (high, medium, low)
- **Success Response**: `200 OK`
```json
{
  "tasks": [
    {
      "_id": "task_id",
      "title": "Complete project",
      "status": "pending",
      "priority": "high",
      "owner": "user_id",
      "createdAt": "2023-10-29T10:00:00.000Z",
      "updatedAt": "2023-10-29T10:00:00.000Z"
    }
  ],
  "page": 1,
  "pages": 1,
  "total": 1
}
```

#### Create Task
- **URL**: `/tasks`
- **Method**: `POST`
- **Auth Required**: Yes
- **Request Body**:
```json
{
  "title": "Complete project",
  "status": "pending",
  "priority": "high"
}
```
- **Success Response**: `201 Created`
```json
{
  "_id": "task_id",
  "title": "Complete project",
  "status": "pending",
  "priority": "high",
  "owner": "user_id",
  "createdAt": "2023-10-29T10:00:00.000Z",
  "updatedAt": "2023-10-29T10:00:00.000Z"
}
```

#### Update Task
- **URL**: `/tasks/:id`
- **Method**: `PUT`
- **Auth Required**: Yes
- **URL Parameters**: `id=[task_id]`
- **Request Body**:
```json
{
  "title": "Updated title",
  "status": "in-progress",
  "priority": "medium"
}
```
- **Success Response**: `200 OK`
```json
{
  "_id": "task_id",
  "title": "Updated title",
  "status": "in-progress",
  "priority": "medium",
  "owner": "user_id",
  "createdAt": "2023-10-29T10:00:00.000Z",
  "updatedAt": "2023-10-29T10:00:00.000Z"
}
```

#### Delete Task
- **URL**: `/tasks/:id`
- **Method**: `DELETE`
- **Auth Required**: Yes
- **URL Parameters**: `id=[task_id]`
- **Success Response**: `200 OK`
```json
{
  "message": "Task deleted"
}
```

## Error Handling

All endpoints may return these errors:

- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Missing or invalid token
- `403 Forbidden`: Valid token but insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

Error responses follow this format:
```json
{
  "message": "Error description here"
}
```

## Rate Limiting

- 100 requests per IP per minute
- Exceeded limit response: `429 Too Many Requests`

## Testing API Endpoints

You can test the API using tools like Postman or curl commands:

### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"New Task","status":"pending","priority":"high"}'
```