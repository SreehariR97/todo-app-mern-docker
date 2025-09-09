# MERN Stack Todo Application

A full-stack Todo application built with MongoDB, Express.js, React, and Node.js (MERN Stack), containerized with Docker for easy deployment.

## Features

- ✅ Create, read, update, and delete todos
- 🎯 Set priority levels (Low, Medium, High)
- 📅 Add due dates to tasks
- 🔍 Search and filter todos
- 📱 Responsive design for mobile and desktop
- 🎨 Modern and beautiful UI with smooth animations
- 🐳 Docker containerization for easy deployment
- 🔄 Real-time updates

## Tech Stack

### Frontend
- React 18
- Axios for API calls
- Modern CSS with animations
- Responsive design

### Backend
- Node.js & Express.js
- MongoDB with Mongoose ODM
- RESTful API
- CORS enabled

### DevOps
- Docker & Docker Compose
- Environment variable configuration
- Volume mounting for development

## Prerequisites

- Docker and Docker Compose installed on your machine
- Node.js and npm (for local development without Docker)
- Git

## Quick Start with Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd MERN-docker-compose
```

2. Start the application with Docker Compose:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

4. To stop the application:
```bash
docker-compose down
```

To stop and remove volumes (this will delete all data):
```bash
docker-compose down -v
```

## Local Development (Without Docker)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
NODE_ENV=development
```

4. Start MongoDB locally (make sure MongoDB is installed)

5. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

## API Endpoints

### Todos

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a single todo
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion
- `DELETE /api/todos/:id` - Delete a todo

### Health Check

- `GET /api/health` - Check server status

## Project Structure

```
MERN-docker-compose/
├── backend/
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── TodoForm.js
│   │   │   ├── TodoList.js
│   │   │   ├── TodoItem.js
│   │   │   └── FilterBar.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
└── README.md
```

## Docker Commands

### Build and start containers:
```bash
docker-compose up --build
```

### Start containers in detached mode:
```bash
docker-compose up -d
```

### View logs:
```bash
docker-compose logs -f
```

### View logs for a specific service:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Restart a specific service:
```bash
docker-compose restart backend
```

### Execute commands in a running container:
```bash
docker-compose exec backend sh
docker-compose exec frontend sh
docker-compose exec mongodb mongosh
```

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

### Frontend
- `REACT_APP_API_URL` - Backend API URL

## Features in Detail

### Todo Management
- Create todos with title and optional description
- Set priority levels to organize tasks
- Add due dates for time-sensitive tasks
- Mark todos as complete/incomplete
- Edit existing todos
- Delete todos

### Search and Filter
- Search todos by title or description
- Filter by status (All, Active, Completed)
- Real-time search results

### UI/UX Features
- Clean and modern interface
- Smooth animations and transitions
- Responsive design for all devices
- Visual feedback for all actions
- Priority color coding
- Overdue task highlighting

## Troubleshooting

### MongoDB Connection Issues
If you encounter MongoDB connection errors:
1. Ensure MongoDB container is running: `docker-compose ps`
2. Check MongoDB logs: `docker-compose logs mongodb`
3. Verify the connection string in docker-compose.yml

### Port Already in Use
If ports 3000, 5000, or 27017 are already in use:
1. Stop the conflicting service, or
2. Change the port mappings in docker-compose.yml

### Container Not Updating
If changes aren't reflected:
```bash
docker-compose down
docker-compose up --build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please create an issue in the repository.

---

Built with ❤️ using the MERN Stack
