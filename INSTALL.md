# 🚀 Installation Guide - Student Marks Predictor

This guide will help you set up and run the Student Marks Predictor on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8 or higher** ([Download Python](https://www.python.org/downloads/))
- **pip** (comes with Python)
- **Git** (optional, for cloning) ([Download Git](https://git-scm.com/downloads))

### Verify Installation

Open your terminal/command prompt and run:

```bash
python --version   # Should show Python 3.8 or higher
pip --version      # Should show pip version
```

**Note for Mac/Linux users:** You may need to use `python3` and `pip3` instead of `python` and `pip`.

---

## 📥 Step 1: Get the Project Files

### Option A: Download ZIP
1. Download the project ZIP file
2. Extract to your desired location (e.g., `D:/ML PROJECT/StudentMarksPredictor`)

### Option B: Clone with Git
```bash
git clone <repository-url>
cd StudentMarksPredictor
```

---

## 🔧 Step 2: Create Virtual Environment

A virtual environment keeps project dependencies isolated from your system Python.

### Windows (PowerShell)
```powershell
# Navigate to project directory
cd "D:\ML PROJECT\StudentMarksPredictor"

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# You should see (venv) in your prompt
```

### Windows (Command Prompt)
```cmd
cd "D:\ML PROJECT\StudentMarksPredictor"
python -m venv venv
venv\Scripts\activate.bat
```

### Mac/Linux
```bash
cd ~/ML_PROJECT/StudentMarksPredictor

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# You should see (venv) in your prompt
```

**Important:** Your terminal prompt should now show `(venv)` at the beginning, indicating the virtual environment is active.

---

## 📦 Step 3: Install Dependencies

With the virtual environment activated, install all required packages:

```bash
pip install -r requirements.txt
```

**This will install:**
- Django 4.x (Web framework)
- Django REST Framework (API toolkit)
- Pandas & NumPy (Data processing)
- Scikit-Learn (Machine Learning)
- Django CORS Headers (Cross-origin requests)

**Installation may take 2-5 minutes** depending on your internet speed.

### Verify Installation
```bash
pip list
```

You should see all packages listed above.

---

## 🗄️ Step 4: Set Up Database

Django uses SQLite by default (no separate installation needed).

Run these commands to create database tables:

```bash
# Create migration files (if not already present)
python manage.py makemigrations

# Apply migrations to database
python manage.py migrate
```

**Expected Output:**
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, api
Running migrations:
  Applying api.0001_initial... OK
  ...
```

---

## ▶️ Step 5: Start the Server

Start the Django development server:

```bash
python manage.py runserver
```

**Expected Output:**
```
Watching for file changes with StatReloader
Performing system checks...

System check identified no issues (0 silenced).
December 09, 2025 - 04:30:00
Django version 4.x, using settings 'student_predictor.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

**The server is now running!** 🎉

---

## 🌐 Step 6: Access the Application

1. Open your web browser
2. Navigate to: **http://127.0.0.1:8000** or **http://localhost:8000**
3. You should see the Student Marks Predictor interface

---

## 🎯 Step 7: Initialize Training Data

On your first visit, the database is empty. Follow these steps:

1. Click on **"Training Data"** tab
2. Click **"Reset Default Data"** button
3. Confirm the action in the popup
4. You should now see 30 training records in the table

**Now you're ready to make predictions!** 🚀

---

## 🛑 Stopping the Server

To stop the server:
- Press `CTRL + C` in the terminal where the server is running
- The server will gracefully shut down

---

## 🔄 Running Again Later

When you want to use the application again:

1. **Activate Virtual Environment**
   ```bash
   # Windows PowerShell
   cd "D:\ML PROJECT\StudentMarksPredictor"
   .\venv\Scripts\activate
   
   # Mac/Linux
   cd ~/ML_PROJECT/StudentMarksPredictor
   source venv/bin/activate
   ```

2. **Start Server**
   ```bash
   python manage.py runserver
   ```

3. **Access Application**
   - Open browser: http://127.0.0.1:8000

---

## ⚠️ Troubleshooting

### Issue: `python` command not found

**Solution:**
- **Windows:** Reinstall Python and check "Add Python to PATH" during installation
- **Mac/Linux:** Use `python3` instead of `python`

### Issue: `pip` command not found

**Solution:**
```bash
python -m pip install --upgrade pip
```

### Issue: Virtual environment won't activate

**Windows PowerShell Solution:**
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy RemoteSigned

# Then try activating again
.\venv\Scripts\activate
```

### Issue: Port 8000 already in use

**Solution:**
```bash
# Use a different port
python manage.py runserver 8080

# Then access: http://127.0.0.1:8080
```

### Issue: Module not found errors

**Solution:**
```bash
# Ensure virtual environment is activated (you should see (venv))
# Then reinstall dependencies
pip install -r requirements.txt
```

### Issue: Database errors after migration

**Solution:**
```bash
# Delete database file
# Windows
del db.sqlite3

# Mac/Linux
rm db.sqlite3

# Recreate database
python manage.py migrate
```

### Issue: CORS errors in browser console

**Solution:**
- Ensure `django-cors-headers` is installed
- Check `settings.py` has `CORS_ALLOW_ALL_ORIGINS = True`
- Restart server

---

## 📱 Different Platforms

### Windows Specific Notes
- Use backslashes in paths: `D:\ML PROJECT\StudentMarksPredictor`
- PowerShell is recommended over Command Prompt
- If activation fails, adjust execution policy (see troubleshooting)

### Mac Specific Notes
- Use `python3` and `pip3` commands
- Virtual environment activation: `source venv/bin/activate`
- Paths use forward slashes: `~/ML_PROJECT/StudentMarksPredictor`

### Linux Specific Notes
- May need to install `python3-venv`: `sudo apt install python3-venv`
- Use `python3` and `pip3` commands
- Ensure you have write permissions in project directory

---

## 🔐 Security Notes (For Production)

**This setup is for DEVELOPMENT ONLY.** For production deployment:

1. **Change SECRET_KEY** in `settings.py`
2. **Set DEBUG = False**
3. **Configure ALLOWED_HOSTS**
   ```python
   ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
   ```
4. **Restrict CORS**
   ```python
   CORS_ALLOWED_ORIGINS = [
       "https://yourdomain.com",
   ]
   ```
5. **Use PostgreSQL** instead of SQLite
6. **Set up HTTPS**
7. **Use production server** (Gunicorn, uWSGI)

---

## 📚 Next Steps

After successful installation:

1. **Read the User Guide:** Check `USAGE.md` for how to use the application
2. **Explore the API:** See `API.md` for API documentation
3. **Make Predictions:** Try different study hour combinations
4. **Add Custom Data:** Train the model with your own examples

---

## 🆘 Getting Help

If you encounter issues:

1. **Check Error Messages:** Read terminal/browser console output carefully
2. **Review Documentation:** Check README.md, USAGE.md, and API.md
3. **Verify Python Version:** Ensure you're using Python 3.8+
4. **Check Virtual Environment:** Ensure `(venv)` shows in terminal
5. **Reinstall Dependencies:** `pip install -r requirements.txt`

---

## ✅ Installation Checklist

Use this checklist to verify successful installation:

- [ ] Python 3.8+ installed and verified
- [ ] Project files downloaded/cloned
- [ ] Virtual environment created
- [ ] Virtual environment activated (shows `(venv)`)
- [ ] Dependencies installed from requirements.txt
- [ ] Database migrations applied successfully
- [ ] Server starts without errors
- [ ] Application accessible at http://127.0.0.1:8000
- [ ] Default training data loaded (30 records)
- [ ] Can make a test prediction successfully

---

## 🎓 Quick Command Reference

```bash
# Activate virtual environment (Windows)
.\venv\Scripts\activate

# Activate virtual environment (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver

# Start server on different port
python manage.py runserver 8080

# Deactivate virtual environment (any OS)
deactivate
```

---

**Congratulations! You've successfully set up the Student Marks Predictor!** 🎉

Happy predicting! 📊✨
