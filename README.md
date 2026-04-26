
# Job / Internship Application Tracker

A full-stack web application to track job and internship applications with complete CRUD functionality, status management, and secure user authentication.


## Why this project?
This project was built to demonstrate real-world CRUD fundamentals, clean REST API design, practical frontend-backend integration, and JWT knowledge  — without unnecessary complexity.


## Tech Stack
**Frontend**
- React (Vite)
- JavaScript (ES6+)
- CSS

**Backend** 
- Node.js 
- Express.js
- MongoDB (Mongoose)
- REST APIs

**Authentication**
- JSON Web Tokens (JWT)


## Features
- Add, view, update, and delete job applications (CRUD)
- Track application status (Applied, Interview, Offer, Rejected)
- Filter applications based on status
- Dashboard statistics (total, applied, interview, offer, rejected)
- Secure user authentication using JWT
- User-specific data isolation (each user sees only their applications)
- Clean and responsive UI with structured layout


## Backend API Endpoints
- POST `/api/auth/register` → Register User
- POST `/api/auth/login` → Login User
- POST `/api/applications` → Create application
- GET `/api/applications` → Get all applications
- PUT `/api/applications/:id` → Update application
- DELETE `/api/applications/:id` → Delete application


## Data Model
Each application contains:
- Company name
- Role
- Status (Applied / Interview / Offer / Rejected)
- Source
- Notes


## Design Decisions
- Frontend-based filtering and stats to avoid unnecessary API calls
- RESTful API structure for clear separation of concerns
- JWT authentication for stateless and scalable session handling
- Modular backend architecture (routes, controllers, models)


## What I Learned
- Building REST APIs with proper error handling
- Connecting React frontend to backend APIs
- Managing application state without overengineering
- Structuring a full-stack project cleanly


## Future Improvements
- Pagination for large datasets
- Search functionality (company/role)
- Better UI enhancements


## Key Learnings
- Implementing full-stack CRUD operations
- Designing and securing APIs with JWT
- Managing frontend-backend data synchronization
- Debugging real-world issues (auth errors, API failures, UI bugs)


## Author
Rajshree 
(BTech IT Student | Aspiring Software Engineer)


## Why This Project?
This project demonstrates practical full-stack development skills including:
- API design
- Authentication
- Database integration
- Real-world application logic

