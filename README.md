# Task Management System (Node.js, Express & MongoDB)

A REST API to create, view, update, delete, search, filter and sort tasks. All data is stored in MongoDB (Atlas) and persists after server restarts.

**Live API:** https://task-management-system-aknw.onrender.com/
**Author:** Rakshitha

## Features
- Full CRUD for tasks (create, read, update, delete)
- Input validation (required title, allowed status/priority values)
- Error handling with proper HTTP status codes (400, 404, 500)
- Filter by status, priority and category
- Search by title, sort by latest / oldest / due date
- Task summary (total, pending, in-progress, completed)
- **Bonus:** pagination, task categories, overdue tasks

## Tech Stack
Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, Nodemon, Postman, Git/GitHub

## Folder Structure
```
task-management-system/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/errorMiddleware.js
├── postman/
├── server.js
├── .env.example
├── .gitignore
└── README.md
```

## Setup
```bash
git clone https://github.com/rakshitha120107/task-management-system.git
cd task-management-system
npm install
cp .env.example .env     # Windows PowerShell: copy .env.example .env
npm run dev
```
The server runs at `http://localhost:5000`.

## Environment Variables
Create a `.env` file (never commit it):

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string (local or Atlas) |

Example (`.env.example`):
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/task-management?retryWrites=true&w=majority
```

## Task Schema
| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Auto-generated |
| `title` | String | Required, 3-100 characters |
| `description` | String | Optional |
| `status` | String | Pending (default), In Progress, Completed |
| `priority` | String | Low, Medium (default), High |
| `dueDate` | Date | Optional |
| `category` | String | Personal, Work, Study, Other (default) |
| `createdAt` / `updatedAt` | Date | Automatic |

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task summary counts |
| GET | `/api/tasks/overdue` | Overdue tasks (bonus) |

**Query parameters for `GET /api/tasks`:**
`status`, `priority`, `category`, `search`, `sort` (`latest`, `oldest`, `dueDate`), `page`, `limit`

Examples: `/api/tasks?status=Pending`, `/api/tasks?priority=High`, `/api/tasks?search=node`, `/api/tasks?sort=dueDate&page=1&limit=5`

**Sample request body:**
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

## HTTP Status Codes
| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input or invalid ID |
| 404 | Task or route not found |
| 500 | Internal server error |

## Postman Testing
The exported collection is in `postman/Task-Management-API.postman_collection.json`.

### Server status (200)
<img width="1606" height="996" alt="Screenshot 2026-12-14 104647" src="https://github.com/user-attachments/assets/5cf66ccd-6d9e-4e5b-8955-10e24fce5aa2" />


### Create task (201)
<img width="1587" height="990" alt="Screenshot 2026-12-14 104834" src="https://github.com/user-attachments/assets/935990ca-29bc-41ee-885f-c02a992ce2fe" />


### Get all tasks (200)
<img width="1911" height="1142" alt="Screenshot 2026-12-14 134652" src="https://github.com/user-attachments/assets/df5a70e4-768e-4505-bbfa-1592b1a173b9" />


### Task summary (200)
<img width="1598" height="997" alt="Screenshot 2026-12-14 110402" src="https://github.com/user-attachments/assets/37f8bb94-b2dd-4415-a617-15fe91b3a6f2" />


### Error: invalid ID on update (400)
<img width="1585" height="993" alt="Screenshot 2026-12-14 105004" src="https://github.com/user-attachments/assets/282e7d64-0a97-4c6e-8c9c-56a562d6b6aa" />


### Error: invalid ID on delete (400)
<img width="1582" height="1000" alt="Screenshot 2026-12-14 105102" src="https://github.com/user-attachments/assets/e4cc99ae-a681-4e18-a03f-36a4d84df844" />



### Live API test on Render (201)
<img width="1912" height="1131" alt="Screenshot 2026-12-14 134549" src="https://github.com/user-attachments/assets/bea98f57-097d-4c51-82ef-7e7f660241c2" />


## Deployment
- Database: MongoDB Atlas
- Backend: Render (build command `npm install`, start command `npm start`, `MONGO_URI` set as an environment variable)

