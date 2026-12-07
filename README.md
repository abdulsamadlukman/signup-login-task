# Authentication System (Sign In & Register)

A full-stack user registration and login system built with **FastAPI**, **SQLAlchemy**, **MySQL**, and a clean **HTML/CSS/JavaScript** frontend.

## Features
- **User Registration:** Validates email format, hashes passwords with `bcrypt`, and stores users in MySQL.
- **User Login:** Verifies credentials and authenticates users via REST API.
- **Responsive UI:** Tabbed Sign In / Create Account card with password visibility toggles and status alerts.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
- **Backend:** Python, FastAPI, Pydantic, SQLAlchemy, PyMySQL, `bcrypt`
- **Database:** MySQL

## Project Structure
```text
├── frontend/
│   ├── index.html      # Sign In & Create Account UI
│   ├── style.css       # Styling
│   └── script.js       # Tab switching & FastAPI fetch requests
├── main.py             # FastAPI app, CORS setup, and auth routes
├── db.py               # Database engine and session setup
├── model.py            # SQLAlchemy User table model
├── .env                # Environment variables (ignored by Git)
└── requirements.txt    # Python dependencies
```

## Setup & Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd <your-project-folder>
```

### 2. Create and activate a virtual environment
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 3. Install dependencies
```powershell
pip install "fastapi[standard]" sqlalchemy pymysql "pydantic[email]" bcrypt python-dotenv
```

### 4. Configure environment variables
Create a `.env` file in the root directory:
```env
passowrd=your_mysql_password
```

### 5. Create the MySQL database
Make sure your database exists in MySQL before starting the server:
```sql
CREATE DATABASE your_database_name;
```

## Running the App

1. **Start the FastAPI backend:**
   ```powershell
   uvicorn main:app --reload
   ```
   API runs at `http://127.0.0.1:8000` (interactive docs at `http://127.0.0`).

2. **Start the frontend:**
   Open `index.html` with VS Code **Live Server** or run:
   ```powershell
   python -m http.server 5500
   ```
   Visit `http://127.0.0.1:5500` in your browser.

## API Endpoints

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Create a new user account | `{"name", "email", "password"}` |
| `POST` | `/login` | Authenticate an existing user | `{"email", "password"}` |
