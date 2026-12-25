# CareerPilot – Placement and Opportunity Management Platform

**Your complete placement journey, organised in one place.**

CareerPilot is a MERN-stack web application designed to help students, graduates, and job seekers organise and manage their placement and job application journey.

It provides a centralised platform to track job applications, monitor application statuses, manage interview and assessment schedules, keep track of important deadlines, and analyse application progress.

## 1. Key Features

### Dashboard
- Overview of total applications, interviews, assessments, and offers.
- Recent applications for quick access.
- Upcoming deadlines, interviews, and assessments.
- Separate scrollable sections for recent applications and upcoming events.
- Option to view all upcoming events or only events within the next week.

### Application Management
- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Track application status, including Interested, Applied, Assessment, Interview, Offer, Rejected, and Withdrawn.
- Store company name, job role, job type, location, work mode, application date, deadline, job URL, and notes.

### Search and Filtering
- Search applications by company name or job role.
- Filter applications by application status.
- Filter applications by job type.
- Combine search and filtering to find specific applications.

### Interview and Assessment Tracking
- Record interview and assessment dates.
- Monitor upcoming recruitment activities.
- View scheduled events through the dashboard and calendar.

### Calendar
- Calendar view of application-related events.
- Track deadlines, interviews, and assessments.

### Analytics
- Visual overview of application progress.
- Insights into application statuses and recruitment activity.

### Notifications
- In-app notifications for approaching or overdue deadlines.
- Interview and assessment reminders.
- Mark individual notifications as read.
- Mark all notifications as read.
- Notification read status persists across browser refreshes using local storage.

### Settings
- Manage profile information.
- Set preferred work mode.
- Configure application, interview, and assessment reminder preferences.
- Save preferences locally.

## 2. Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS |
| Frontend build tool | Vite |
| API communication | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database integration | Mongoose |
| API testing | Thunder Client |
| Development environment | Visual Studio Code |
| Version control | Git and GitHub |
| AI-assisted development | Code0 and ChatGPT |

## 3. System Architecture

CareerPilot follows a client-server architecture using the MERN stack.

**Application flow:**

React Frontend → Axios → Express REST API → Controllers → Mongoose Models → MongoDB Atlas

### Frontend
The React frontend provides the user interface, application management features, dashboard, calendar, analytics, and settings.

Axios is used to communicate with the backend REST API.

### Backend
The Node.js and Express.js backend handles API requests, application operations, request processing, and error responses.

The backend is organised into:
- Routes: Define the API endpoints.
- Controllers: Handle application-related operations.
- Models: Define the MongoDB document structure and validation rules.
- Configuration: Establish the MongoDB database connection.

### Database
MongoDB Atlas stores application records. Mongoose provides schema definitions, data validation, and database operations.

## 4. Project Structure

```text
CareerPilot/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Analytics.jsx
│   │   ├── Settings.jsx
│   │   ├── main.jsx
│   │   └── ...
│   ├── index.html
│   └── package.json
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
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/safin-git/CareerPilot.git
cd CareerPilot
```

### Step 2: Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the MongoDB URI with your own MongoDB Atlas connection string. Keep this value private and never commit the `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

The health-check endpoint is:

```text
http://localhost:5000/api/health
```

### Step 3: Configure the Frontend

Open a second terminal and navigate to the client directory:

```bash
cd client
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### Step 4: API Configuration

The frontend API configuration supports an environment-based backend URL.

The application uses:

```javascript
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
```

For local development, the application uses the localhost fallback.

For a deployed environment, the backend URL can be configured through the `VITE_API_URL` environment variable.

## 6. Backend API Endpoints

All application-related endpoints use the base path:

`/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create a new application |
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications/:id` | Retrieve an application by ID |
| PUT | `/api/applications/:id` | Update an existing application |
| DELETE | `/api/applications/:id` | Delete an application |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check whether the backend server is running |

## 7. Data Validation and Error Handling

Mongoose schemas are used to define the application data structure and validation rules.

The application model includes:
- Required company name and job role.
- Minimum length validation for required text fields.
- Enumerated values for job type, work mode, and application status.
- URL validation for job application links.
- Default values for optional fields.
- Automatic creation and update timestamps.

The backend handles common errors, including:
- Invalid application data.
- Invalid MongoDB document IDs.
- Applications that cannot be found.
- Unexpected server errors.

Appropriate HTTP status codes and structured JSON responses are returned to the client.

## 8. Testing and Verification

Thunder Client was used to test the backend REST API.

The following operations were tested:

- Creating an application using POST.
- Retrieving all applications using GET.
- Retrieving a specific application by ID.
- Updating an existing application using PUT.
- Deleting an application using DELETE.
- Rejecting requests with missing required fields.
- Rejecting invalid job URLs.
- Rejecting unsupported application status values.

The frontend was also tested with the backend to verify application creation, editing, deletion, dashboard updates, searching, filtering, and other application features.

## 9. AI-Assisted Development Experience

AI tools were used during development to support code understanding, workflow analysis, configuration improvements, and technical problem-solving.

The tools were used as development assistance, while implementation decisions and application behaviour were reviewed during development.

### Code0 Activities

**Activity 1 – Add Application Workflow Analysis**

**Objective:** Understand how the Add Application feature works across the MERN architecture.

**Code0 contribution:**
- Analysed the React form and its state management.
- Traced the Axios API request.
- Identified the corresponding Express routes and controller functions.
- Explained how Mongoose models and MongoDB Atlas handle application data.
- Traced the response back to the frontend.

**Independent review:**
The workflow was compared with the existing project implementation. The API operations had also been tested independently using Thunder Client.

**Outcome:** Improved understanding of the complete data flow involved in creating and updating an application.

**Activity 2 – Environment-Based API Configuration**

**Objective:** Improve the frontend API configuration to support different environments.

**Code0 contribution:**
- Identified the hardcoded backend API URL in `client/src/services/api.js`.
- Recommended using a Vite environment variable with a localhost fallback.
- Assisted in implementing the configuration change.

**Change implemented:**

```javascript
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
```

**Independent testing:**
- Verified that the frontend loaded successfully.
- Confirmed that the dashboard displayed application data.
- Checked that existing application functionality continued to work.

**Outcome:** Successfully implemented and independently verified environment-based API configuration while retaining the local development fallback.

**Activity 3 – Backend Input Validation Review**

**Objective:** Review the backend application creation and update operations for potential input-handling improvements.

**Code0 contribution:**
- Analysed the application controller, model, and routes.
- Examined how request data is passed to Mongoose.
- Proposed an allowlist approach to identify unexpected request fields.
- Suggested improvements to input validation and update handling.

**Technical review:**
The proposal was reviewed against the existing Mongoose schema behaviour. Mongoose strict mode already handles fields that are not part of the schema by default, so the proposed allowlist was treated as an additional request-validation approach rather than a necessary fix for arbitrary database fields being stored.

**Outcome:** Completed a backend validation review and identified possible improvements. The proposed allowlist changes were not implemented or tested.

### Additional ChatGPT Assistance

ChatGPT was also used during development to:
- Understand frontend and backend code.
- Troubleshoot API and application behaviour.
- Review implementation approaches.
- Improve UI functionality and styling.
- Understand Git, GitHub, and project configuration.

AI suggestions were reviewed before being used. Suggested changes that were not implemented are not presented as completed development work.

## 10. Current Limitations and Future Enhancements

Potential future improvements include:

- User authentication and individual user accounts.
- Cloud deployment and production configuration.
- Automated backend API tests.
- Email or push notifications.
- Advanced analytics and reporting.
- Improved security and access control.

The current notification system provides in-app reminders based on application dates. Read status is stored locally in the browser; it does not currently send email or push notifications.

## 11. Learning Outcomes

Developing CareerPilot provided practical experience with:

- Building a full-stack application using the MERN stack.
- Designing REST APIs using Express.js.
- Connecting a backend to MongoDB Atlas using Mongoose.
- Implementing CRUD operations.
- Handling input validation and API errors.
- Connecting React components to backend services using Axios.
- Managing frontend state and application data.
- Testing APIs using Thunder Client.
- Using Git and GitHub for project organisation.
- Using AI-assisted tools to understand, review, and improve code.

---

**Project:** CareerPilot – Placement and Opportunity Management Platform

**Developed as:** Full-stack MERN application

**Repository:** GitHub – CareerPilot


## Screenshots

### Dashboard
![CareerPilot Dashboard](screenshots/Dashboard(1).png)

### Dashboard
![CareerPilot Dashboard](screenshots/Dashboard(2).png)

### Applications
![Applications Page](screenshots/Applications.png)

### Notification
![Notification](screenshots/Notification.png)

### Calendar
![Calendar](screenshots/Calendar.png)

### Analytics
![Analytics](screenshots/Analytics.png)

### Settings
![Settings](screenshots/Settings.png)
