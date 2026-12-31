# Helpdesk & Ticket Management System (Frontend)

A React + Vite frontend for the **Helpdesk & Ticket Management System**, designed to consume a Spring Boot REST API for managing users, support teams, categories, tickets, and ticket comments.

## Features

- **Tickets Dashboard**
  - Summary KPI cards (Showing, Open, In Progress, Resolved / Closed)
  - Server-side filtering by **Status** (`OPEN`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`) and **Priority** (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`) via `/api/tickets/filter`
  - Pagination support and ticket deletion with error handling
- **Create Ticket**
  - Form populated dynamically with live Categories and Users from the backend
- **Ticket Detail View**
  - Update ticket status and assign tickets to support agents
  - View, add, and delete comments on each ticket
- **Admin Panel**
  - Tabbed CRUD interface for managing **Users**, **Teams**, and **Categories**
  - Confirmation prompts and clear error banners for foreign key constraints

## Tech Stack

- **React** & **Vite**
- **Axios** (configured with `ApiResponse` unwrapping and error extraction)
- **React Router DOM**
- **CSS3** (responsive grid & card layout)

## Project Structure

```text
src/
├── api/
│   ├── axiosClient.js     # Axios instance, ApiResponse unwrapper & error helper
│   ├── userApi.js
│   ├── teamApi.js
│   ├── categoryApi.js
│   ├── ticketApi.js
│   └── commentApi.js
├── components/
│   ├── Navbar.jsx
│   ├── StatusBadge.jsx
│   ├── PriorityBadge.jsx
│   └── ErrorBanner.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── CreateTicket.jsx
│   ├── TicketDetail.jsx
│   └── AdminPanel.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Prerequisites

- **Node.js** (LTS recommended) and **npm**
- Running **Spring Boot Helpdesk Backend** on `http://localhost:8080` with CORS enabled for `http://localhost:5173`

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/parmodsheoran/helperdesk-frontend.git](https://github.com/parmodsheoran/helperdesk-frontend.git)
   cd helperdesk-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   *(On Windows PowerShell with restricted execution policy, use `npm.cmd install`.)*

3. **Run the development server**
   ```bash
   npm run dev
   ```
   *(Or `npm.cmd run dev` on restricted PowerShell.)*

4. **Open in browser**
   Visit `http://localhost:5173`. Start by opening the **Admin Panel** to create a Team, Category, and User before creating tickets.

## API Configuration

The Axios base URL is configured in `src/api/axiosClient.js`:

```javascript
baseURL: "http://localhost:8080/api"
```

## Related Repository

- Backend (Java / Spring Boot / JPA / MySQL): `https://github.com/mayanksoni1101/HelperdeskAndTicketManagementSystem`
