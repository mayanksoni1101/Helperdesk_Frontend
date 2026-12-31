
# Helpdesk & Ticket Management System – Frontend

A React-based frontend for a full-stack Helpdesk & Ticket Management System. It connects with a Spring Boot REST API to manage users, support teams, categories, tickets, and comments.

## Features

### Ticket Dashboard
- Dashboard summary cards.
- Filter tickets by status and priority.
- Pagination support.
- Delete tickets with error handling.

### Ticket Management
- Create tickets using dynamically loaded categories and users.
- View ticket details.
- Update ticket status.
- Assign tickets to support agents.
- Add, view, and delete comments.

### Admin Panel
- Manage users.
- Manage support teams.
- Manage categories.
- CRUD operations with confirmation and error handling.

## Technology Stack

**Frontend**
- React 19
- Vite 6
- JavaScript
- Axios
- React Router DOM
- CSS3

**Backend**
- Java 25
- Spring Boot 4.x
- Spring Data JPA
- Hibernate
- PostgreSQL

## Project Structure

```text
src/
├── api/
├── components/
├── pages/
├── App.jsx
├── main.jsx
└── index.css
```

## Prerequisites

- Node.js and npm
- Spring Boot backend
- PostgreSQL database

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mayanksoni1101/Helperdesk_Frontend.git
cd Helperdesk_Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### 4. Start the frontend

```bash
npm run dev
```

Open:

http://localhost:5173

Make sure the Spring Boot backend is running and CORS allows requests from the frontend origin.

## API Configuration

The Axios instance uses the environment variable:

```javascript
baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api"
```

## Related Repository

**Backend Repository:**

https://github.com/mayanksoni1101/HelperdeskAndTicketManagementSystem

## Project Status

Frontend and backend development completed for the currently implemented features. Authentication and authorization can be considered future enhancements.
