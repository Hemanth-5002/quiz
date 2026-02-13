# Career Calculus | Premium Quiz Engine

Career Calculus is a state-of-the-art, full-stack quiz application designed with a premium user experience and robust backend integration. It features a modern Glassmorphism UI, automated performance reporting via email, and dynamic question generation.

## 🚀 Features

- **Premium UI/UX**: Built with a "Glassmorphism" dark theme, featuring smooth animations, radial glows, and responsive design using Tailwind CSS.
- **Secure Authentication**: Complete Sign-In and Registration system with password hashing using Bcrypt.
- **Dynamic Quiz Engine**: 
    - Fetches randomized questions across multiple topics (Calculus, Math, Logic, Language, etc.).
    - Integrated with **n8n workflows** for external data fetching.
    - Local fallback mechanisms ensure reliability.
- **Automated Reporting**: 
    - Instant score calculation.
    - Automated performance reports sent directly to the user's email via **Nodemailer**.
- **Data Persistence**: Stores user profiles and quiz history in a **MySQL** database.

## 🛠️ Tech Stack

- **Frontend**: HTML5, Tailwind CSS, Lucide Icons, JavaScript (ES6+).
- **Backend**: Node.js, Express.js.
- **Database**: MySQL.
- **Reporting**: Nodemailer (Gmail integration).
- **Automation**: n8n Webhooks.

## 📦 Project Structure

```text
quiz/
├── backend/
│   ├── server.js          # Express server & API endpoints
│   ├── init-db.js         # Database initialization script
│   ├── .env               # Environment variables
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── index.html         # Main SPA (Single Page Application)
│   └── schema.sql         # MySQL database schema
└── .gitignore             # Standard git ignore rules
```

## ⚙️ Setup & Installation

### 1. Database Setup
- Ensure MySQL is running on your system.
- Create a database: `CREATE DATABASE quiz_db;`
- Run the schema provided in `frontend/schema.sql` or use the initialization script:
  ```bash
  cd backend
  node init-db.js
  ```

### 2. Backend Configuration
- Create a `.env` file in the `backend/` directory:
  ```env
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=your_password
  DB_NAME=quiz_db
  EMAIL_USER=your_email@gmail.com
  EMAIL_PASS=your_app_password
  ```

### 3. Installation
```bash
# Install backend dependencies
cd backend
npm install

# Start the server
node server.js
```

### 4. Running the Frontend
- Simply open `frontend/index.html` in your browser or use a Live Server.

## 📧 Email Reporting
The application uses Gmail's SMTP service. To enable this, you must use an **App Password** from your Google Account settings.

---
*Created by Hemanth*
