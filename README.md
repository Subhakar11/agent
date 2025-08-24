# MERN Stack Machine Test - Admin & Agent Management System

## **Overview**

This project is a basic MERN stack application designed for **Admin User Login**, **Agent Creation & Management**, and **CSV Upload & Task Distribution**. The system allows an admin to log in, manage agents, upload CSV lists, and distribute tasks evenly among agents.

---

## **Features**

### 1. User Login
- Secure login for admin users.
- Authentication using **JSON Web Tokens (JWT)**.
- Redirect to dashboard on successful login.
- Proper error messages on failed login.

### 2. Add Agents
- Admin can create and manage agents.
- Each agent has:
  - Name
  - Email
  - Mobile Number (with country code)
  - Password

### 3. Upload CSV & Distribute Lists
- Supports CSV files with columns:
  - `FirstName` (Text)
  - `Phone` (Number)
  - `Notes` (Text)
- File validation: Accepts only `.csv`, `.xlsx`, `.xls`.
- Distributes tasks equally among 5 agents:
  - If items are not divisible by 5, remaining items are distributed sequentially.
- Stores distributed lists in **MongoDB**.
- Displays distributed lists for each agent in the frontend.

---

## **Technical Stack**

- **Frontend:** React.js / Next.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT
- **File Handling:** Multer (for CSV uploads)
- **Other Libraries:** csv-parser / XLSX (for CSV & Excel parsing)

---

## **Project Setup**

### Prerequisites
- Node.js and npm installed
- MongoDB instance (local or cloud)
- `.env` file with the following:
  ```env
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_jwt_secret
  PORT=5000


Usage Instructions

Admin Login:
Use the registered admin credentials to log in.
Add Agents:
Navigate to the Agents section and add agent details.
Upload CSV & Distribute:
Go to the Upload section.
Upload the CSV/XLSX file.
Tasks will be automatically distributed among 5 agents.
Check the dashboard to view assigned tasks.


google drive video link https://drive.google.com/file/d/1v-bf0fRrKKO7MKWa1CjiCT9OVbMqNmtW/view?usp=sharing