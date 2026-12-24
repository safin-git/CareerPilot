# CareerPilot – Placement and Opportunity Management Platform

**Your complete placement journey, organised in one place.**

CareerPilot is a MERN-stack web application designed to help students, graduates and job seekers organise and track their job applications, interviews, assessments and placement activities from a single dashboard.

## Features

- **Dashboard:** View application statistics, recent applications and upcoming events.
- **Application Management:** Create, view, edit and delete job applications.
- **Search and Filters:** Search by company or role and filter applications by status and job type.
- **Interview and Assessment Tracking:** Record scheduled interviews, assessments and application deadlines.
- **Calendar:** View important placement-related events in a calendar.
- **Analytics:** View an overview of application progress and outcomes.
- **Notifications:** Receive in-app reminders for approaching deadlines, interviews and assessments.
- **Settings:** Manage profile information, preferred work mode and notification preferences.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB Atlas
- Mongoose

**Development and Testing**
- Visual Studio Code
- Thunder Client
- GitHub

## Application Architecture

CareerPilot follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Controllers perform operations using Mongoose models.
5. MongoDB Atlas stores application records.
6. Responses are returned to the frontend and displayed to the user.

**Architecture flow:**

React Frontend → Axios → Express REST API → Controllers → Mongoose Models → MongoDB Atlas

## Project Structure

```text
CareerPilot/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Analytics.jsx
│   │   └── Settings.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerPilot
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs locally on port 5000 by default.

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Vite displays the local frontend URL in the terminal.

### 4. Database configuration

Create a MongoDB Atlas database and configure the connection string in the backend `.env` file.

**Important:** Never commit `.env` files, database credentials or other secrets to GitHub.

## API Endpoints

Base URL: `/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create an application |
| GET | `/` | Retrieve all applications |
| GET | `/:id` | Retrieve one application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

Health check: `GET /api/health`

## Validation and Error Handling

The backend uses Mongoose schema validation to enforce required fields, accepted application statuses, job types, work modes and valid job URLs.

The API also handles invalid IDs, missing records and server errors with appropriate HTTP status codes and structured responses.

## Testing

Backend API operations were tested using Thunder Client, including:

- Creating and retrieving applications.
- Updating and deleting application records.
- Testing required-field validation.
- Testing invalid URLs and unsupported status values.
- Checking responses for invalid or missing records.

## AI-Assisted Development

AI assistance was used during development to help understand unfamiliar concepts, debug errors, improve frontend styling and review application logic.

Development activities were independently checked by running the application, testing API endpoints, inspecting the source code and verifying the resulting behaviour.

**Code0:** Code0 was installed and configuration was attempted, but its Copilot CLI authentication could not be completed because the account was not licensed. Therefore, no Code0-assisted development activities are claimed.

## Future Improvements

- User authentication and individual user accounts.
- Email and push notifications.
- Advanced reporting and analytics.
- Deployment and production configuration.

## Author

Developed as a MERN-stack placement and opportunity management project.
