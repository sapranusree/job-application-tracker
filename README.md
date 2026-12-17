# Job Application Tracker (MERN Stack)

A full-stack Job Application Tracker built with **MongoDB Atlas, Express.js, React (Vite), and Node.js** to help track internship and job applications in one place.

## Features
- **Full CRUD Operations:** Add, view, edit, and delete job applications backed by MongoDB Atlas.
- **One-Click Status Updates:** Instantly change status (`Applied`, `Interview`, `Offer`, `Rejected`) directly from any card.
- **Summary Analytics Bar:** Live metrics for Total Applications, Response Rate (%), Interview Rate (%), and Offers.
- **Search & Status Filters:** Filter applications by status with dynamic counts and search by company or role.
- **CSV Export:** Download all tracked applications as a `.csv` file with one click.
- **Structured Backend:** Clean separation into `config`, `models`, `controllers`, and `routes` with Mongoose validation and environment variables.

## Tech Stack
- **Frontend:** React (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Tools:** VS Code, CodeZero (Code0), Git & GitHub

## Folder Structure
```text
job-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env            # Ignored in git
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
