# PrepPath.ai - Detailed Setup

## Prerequisites
- Node.js & npm
- Python 3.8+
- MySQL Server (running on localhost)

## 1. Frontend Setup (React)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```

## 2. Backend Setup (Flask + MySQL + Gemini)
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```
3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. **Database Setup**:
   - Ensure MySQL is running.
   - Run the schema script to create the database and tables:
     ```bash
     mysql -u root -p < schema.sql
     # Or run the SQL commands in schema.sql manually in your MySQL client (Workbench/DBeaver).
     ```
5. **Configuration**:
   - Rename `.env.example` to `.env`.
   - Update `GOOGLE_API_KEY` with your Gemini API key (get it from Google AI Studio).
   - Update `MYSQL_PASSWORD` if you have one set.

6. Start the Backend Server:
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`.

## 3. Integration
- The React frontend is configured to talk to `http://localhost:5000/api`.
- When you fill the Onboarding form, it will:
  1. Save your profile to MySQL.
  2. Call Gemini AI to generate a study plan.
  3. Save the plan to MySQL and LocalStorage.
  4. Navigate to Dashboard.
- The Interview page uses the backend to get AI responses.
