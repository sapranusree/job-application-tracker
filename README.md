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
CodeZero Documented Tasks
1.**Caught 'backend/.env' in Git Tree:**I checked my first commit in CodeZero's Git Tree and found out that the 'backend/.env' was uploaded with my project. I removed it from Git Tracking using the'git rm --cached backend,/env', updated the './gitignore', and pushed the fix. I also checked Git Treeagain to make sure it showed 'D backend/.env'.
**Checked commit history and sync:** I used the commit graph in Git Tree to confirm thatmy local 'main'branch method'origin/main; and to double -check that the screenshots commit only added screenshots/dashboard.png and screenshots/applications.png'
**Tested CodeZero Chat:**I tried to ask CodeZero Chat to review my 'backend/controllers/applicationController.js', and it showed that the default Copilot provided needs the github Copilot CLI installed and signed on my system.
**Checked functions, Graph, and tasks tab:**I opened these three tabs to inspect my project structure and saw that the repository was still waiting to be indexed. There were 0 nodes, 0 edges in graph. Nothing was listed under Functions or Tasks  
