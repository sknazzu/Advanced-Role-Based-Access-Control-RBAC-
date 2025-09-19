# Job Posting and Application Portal  

A full-stack web application that allows recruiters to post jobs and candidates to apply for them.  
This project builds upon the **Candidate Management System** (Project 1) and introduces **relational modeling** with jobs and applications.  

---

## 🚀 Features  

### Candidate Management  
- Add, view, update, and delete candidates.  
- Store candidate details (name, email, phone, status, resume link).  

### Job Management  
- Add, view, update, and delete job postings.  
- Store job details (title, description, required skills, recruiter ID).  

### Applications (Many-to-Many Relationship)  
- A candidate can apply for multiple jobs.  
- A job can have multiple applicants.  
- View all candidates who applied to a specific job.  

---

## 🗄️ Database Schema  

### Tables  
- **candidates**: Stores candidate details.  
- **jobs**: Stores job postings.  
- **applications**: Links candidates and jobs (many-to-many).  

### ER Diagram  
![Database Tables](images/db-tables.png)  
![Sample Data](images/db-data.png)  

---

## ⚙️ Backend (Spring Boot)  

### Technology Stack  
- **Java 17+**  
- **Spring Boot** (REST APIs)  
- **Spring Data JPA** (ORM)  
- **MySQL** (Database)  
- **Lombok** (Reduce boilerplate)  

### Setup Instructions  

1. Clone the repository:  
   ```bash
   git clone https://github.com/your-username/job-portal.git
   cd job-portal/backend

Configure application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/jobportal
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true


Run the application:

mvn spring-boot:run

API Endpoints
Candidate APIs

GET /api/candidates → List all candidates

POST /api/candidates → Add new candidate

GET /api/candidates/{id} → Get candidate by ID

PUT /api/candidates/{id} → Update candidate

DELETE /api/candidates/{id} → Delete candidate

Job APIs

GET /api/jobs → List all jobs

POST /api/jobs → Add new job

GET /api/jobs/{id} → Get job by ID

PUT /api/jobs/{id} → Update job

DELETE /api/jobs/{id} → Delete job

Application APIs

POST /api/jobs/{jobId}/apply → Candidate applies for a job

{ "candidateId": 1 }


GET /api/jobs/{jobId}/applicants → Get all applicants for a job

Postman Testing








🎨 Frontend (React + Vite)
Technology Stack

React 18

React Router DOM

Axios (API calls)

Bootstrap 5 (UI styling)

Setup Instructions

Navigate to frontend folder:

cd ../frontend/CandidateManagementSystem-Frontend


Install dependencies:

npm install


Run frontend:

npm run dev


Open browser at:

http://localhost:3000

Frontend Pages
Candidate Screens

Candidate List (/candidates)


Add Candidate (/add-candidate)


Job Screens

Job List (/jobs)


Add Job (/add-job)


Job Details + Apply Button (/jobs/:id)


🧑‍💻 Coding Standards

Naming Conventions:

Java: getCandidateById, updateJob

JS: getJobDetails, applyToJob

Comments:

Explain complex logic, avoid obvious comments.

Example:

// This method inserts a new row into the applications table,
// linking a candidate to a specific job.
public void applyToJob(Long jobId, Long candidateId) { ... }

📊 Future Enhancements

Add authentication (login/signup).

Allow file upload for resumes.

Add recruiter dashboard with analytics.

👩‍💻 Author

Shaik Nazma

LinkedIn: linkedin.com/in/shaik-nazma-556982224

GitHub: github.com/sknazzu


