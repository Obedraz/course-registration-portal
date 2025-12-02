Course Registration Portal – MERN Stack Project

"A full-stack course registration system built using React (Vite), Node.js, Express, and MongoDB.
This application allows students to register for courses by submitting their details, and administrators can view all registrations in real time."

 Features
 Student Features

Register with USN, name, semester, branch

Provide email and phone number

Choose available courses

Auto-validated form inputs

Registration stored in MongoDB instantly

 Admin Features

View all registered students

Display name, USN, branch, semester

View email and phone

View selected courses

Fast API response with Express backend

 Technical Features

Frontend: React + Vite

Backend: Node.js + Express

Database: MongoDB (local or Atlas)

Axios used for API communication

course-registration-portal/
│
├── client/        # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
└── server/        # Node.js backend
    ├── routes/
    ├── models/
    ├── server.js
    └── package.json

    Installation & Setup
1️ Clone the Repository
git clone https://github.com/Obedraz/course-registration-portal.git
cd course-registration-portal

2️ Install Backend Dependencies
cd server
npm install
npm run dev


Backend runs at:
 http://localhost:5000

3️ Install Frontend Dependencies
cd ../client
npm install
npm run dev


Frontend runs at:
 http://localhost:5173

🛠️ API Endpoints
Method	Endpoint	Description
POST	/api/students	Create new student registration
GET	/api/students	Get all registered students
GET	/api/students/by-course/:course	Filter students by course
 Tech Stack
Frontend:

React

Vite

Axios

Backend:

Node.js

Express.js

Mongoose

Database:

MongoDB Community Server

MongoDB Atlas (optional)

Project Purpose

## 📸 Output Screenshots

 Student Registration Page
![Home Page]()
<img width="916" height="659" alt="Screenshot 2025-12-02 230926" src="https://github.com/user-attachments/assets/19e20fe0-39ab-4db9-ae37-e934f0c88d27" />


 Registered Students List
![Registered Students]()
<img width="719" height="600" alt="Screenshot 2025-12-02 230934" src="https://github.com/user-attachments/assets/f15af6c6-2933-47f5-a756-40300b004117" />

 
This project demonstrates:

Full MERN-stack development

REST API development

Component-based frontend design

Real database connectivity

Clean UI + backend integration

Perfect for:

VTU final year submission

MERN practice

Internship/Job GitHub showcase

 Future Enhancements

Admin login system

Student edit/delete

Course filtering UI

Export to CSV

Deploy frontend (Vercel) + backend (Render)


Clean and responsive UI

Dark mode background supported
