# RBAC Application

A full-stack Role-Based Access Control (RBAC) application built using Spring Boot and React.

## Features

* User Registration
* User Login
* JWT Authentication
* Role-Based Authorization
* USER and ADMIN roles
* Protected API Endpoints
* Protected Frontend Routes
* Role-Based Dashboard Content
* Swagger API Documentation
* H2 In-Memory Database

---

## Tech Stack

### Backend

* Java 17
* Spring Boot 3
* Spring Security
* JWT
* Spring Data JPA
* H2 Database
* MapStruct
* Lombok
* Swagger/OpenAPI
* Maven

### Frontend

* React
* TypeScript
* Vite
* React Router
* React Query
* Axios
* React Hook Form
* Tailwind CSS

---

## Project Structure

```text
rbac-app
├── backend
└── frontend
```

---

## Backend Setup

Navigate to backend directory:

```bash
cd backend
```

Run the application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

Swagger:

```text
http://localhost:8080/swagger-ui/index.html
```

H2 Console:

```text
http://localhost:8080/h2-console
```

H2 Credentials:

```text
JDBC URL: jdbc:h2:mem:rbacdb
Username: sa
Password:
```

---

## Frontend Setup

Navigate to frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## API Endpoints

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

### Public Content

```http
GET /api/public
```

### User Content

```http
GET /api/user
```

### Admin Content

```http
GET /api/admin
```

---

## Authentication Flow

1. User registers with a role.
2. User logs in using email and password.
3. Backend validates credentials.
4. JWT token is generated.
5. Frontend stores token in localStorage.
6. Token is attached to protected requests.
7. Spring Security validates JWT and role permissions.

---

## Notes

* Passwords are encrypted using BCrypt.
* H2 is used as an in-memory database.
* Data is reset when the backend application restarts.
* USER role can access user content.
* ADMIN role can access both user and admin content.

  <img width="1919" height="915" alt="image" src="https://github.com/user-attachments/assets/072f6dfc-c5b9-47c9-9d33-21682fcaf6ed" />

<img width="1919" height="841" alt="image" src="https://github.com/user-attachments/assets/6db1586b-8339-452f-aeb5-697ad26538ca" />

<img width="1917" height="875" alt="image" src="https://github.com/user-attachments/assets/93d92974-9c7b-4207-ae21-54cde4d6d00b" />
