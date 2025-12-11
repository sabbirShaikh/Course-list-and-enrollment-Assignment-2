# IT Courses Manager – Assignment 2

A full‑stack application to manage IT courses.  
Backend uses **Node.js + Express**, with data persisted in a **JSON file**.  
Frontend is built with **React**.

---

## Features
### Backend
- Add a new course  
- Get all courses  
- Data stored in `courses.json` file  

### Frontend (React)
- Render list of courses using a single reusable CourseCard component  
- Enroll toggle button (Orange = Not Enrolled, Green = Enrolled)  
- CSS Tailwind 
- API integration using fetch/axios  

---

## Tech Stack

### Backend
- Node.js  
- Express.js  
- JSON File Storage (`courses.json`)

### Frontend
- React (Hooks: useState, useEffect)  
- Tailwind for styling  
- Fetch  

---

## Project Setup

### Clone the Repository
```
git clone <your-repo-url>
cd <project-folder>
```

---

## Backend Setup
```
cd backend
npm install
npm start
```

Server runs at:
```
http://localhost:5000
```

---

## Backend API Endpoints


### 1. Get All Courses  
GET `/courses`

### 2. Enroll Course by id
POST `/courses/:id/enroll`

## JSON File Structure (courses.json)
```
[
  {
    "id": 1,
    "title": "React Basics",
    "description": "Intro to React",
    "image": "react.png",
    "enrolled": false
  }
]
```

---

## Frontend Setup (React)
```
cd frontend
npm install
npm start
```

---

## Frontend Structure
```
src/
│── components/
│     └── CourseCard.jsx
│── pages/
│     └── CoursesPage.jsx
│── App.js
│── index.js
```

---

## Approach
- Backend built using Express with CRUD APIs.  
- Data stored in a JSON file using fs.readFile / fs.writeFile.  
- Frontend fetches backend data and renders multiple CourseCard components dynamically.  
- Enroll button toggles enrolled state (green/orange).  
- Designed reusable UI + clean separation of components and API logic.

---


