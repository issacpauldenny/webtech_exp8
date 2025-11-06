# Digital Notice Board

A full-stack web application for creating and managing digital notices. Built with React for the frontend and Node.js/Express for the backend.

## Features

- User Authentication (Register/Login)
- Create, Read, Update, and Delete Notices
- Responsive Design with Material-UI
- Secure API with JWT Authentication

## Tech Stack

- Frontend:
  - React.js
  - Material-UI
  - React Router
  - Context API for state management

- Backend:
  - Node.js
  - Express.js
  - MongoDB
  - JWT Authentication

## Live Demo

Frontend: [Live Demo Link] (Add your Render frontend URL here)
Backend API: [API Link] (Add your Render backend URL here)

## Local Development Setup

1. Clone the repository:
```bash
git clone [your-repo-url]
cd digital-notice-board
```

2. Install dependencies:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables:

Backend (.env):
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=5001
```

Frontend (.env):
```
REACT_APP_API_URL=http://localhost:5001
```

4. Run the application:

Backend:
```bash
cd backend
npm start
```

Frontend:
```bash
cd frontend
npm start
```

The frontend will run on http://localhost:3000 and the backend on http://localhost:5001.

## Deployment

This application is deployed using Render:
- Frontend is deployed as a static site
- Backend is deployed as a Web Service
- MongoDB Atlas is used for the database

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request