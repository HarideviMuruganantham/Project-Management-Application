# Project Management Application (MERN Stack)

A full-stack web application built with MongoDB, Express.js, React, and Node.js (MERN) to help users manage projects and tasks efficiently.

---

## Features

- User Authentication (Sign Up / Login) with JWT token-based security  
- Create, update, delete projects and tasks  
- Assign tasks with deadlines and status tracking (To Do, In Progress, Done)  
- Responsive and clean UI built with React and Tailwind CSS  
- RESTful API backend built with Express.js and MongoDB  
- Error handling and input validation  
- Secure password hashing with bcrypt

---

## Technologies Used

- **Frontend:** React, Tailwind CSS, Axios  
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt  
- **Tools:** Git, GitHub, Postman (for API testing)

---

## Getting Started

### Prerequisites

- Node.js (v14 or later) and npm installed  
- MongoDB installed locally or use a cloud MongoDB service (e.g., MongoDB Atlas)

### Installation

1. Clone the repo  
   ```bash
   https://github.com/HarideviMuruganantham/Project-Management-Application.git
   cd Project-Management-Application
   
# Edit .env with your MongoDB URI and JWT secret

2. Setup backend
  - cd server
  - npm install
  - cp .env.example .env
  - npm start

3. Setup frontend
  - cd ../client
  - npm install
  - npm start

### Folder Structure
 - /client    # React frontend  
 - /server    # Express backend  

### Future Improvements
  - Add user roles and permissions
  - Real-time updates with WebSockets
  - Enhanced UI with drag-and-drop task management
  - Deployment scripts and CI/CD pipeline

### Contact
  - Created by Haridevi Muruganantham
  - Email: haridevimuruganantham@gmail.com
  - LinkedIn: https://www.linkedin.com/in/haridevi-muruganantham-003926285
