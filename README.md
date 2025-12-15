# 🎓 Student Marks Predictor

A full-stack Machine Learning web application that predicts student marks based on study habits, attendance, and assignment completion using Linear Regression.

![Status](https://img.shields.io/badge/Status-Active-success)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![Django](https://img.shields.io/badge/Django-4.0+-green)

## ✨ Features

### 📊 Intelligent Prediction System
- **ML-Powered**: Uses Scikit-Learn's Linear Regression trained on 30+ diverse student records
- **Real-time Predictions**: Instant mark predictions based on study hours, attendance, and assignments
- **Smart Validation**: Predictions capped at 0-100% to prevent extrapolation errors
- **Safety Guard**: Predictor automatically disables when no training data exists

### 📈 Visual Analytics
- **Gauge Chart**: Dynamic circular gauge showing predicted score percentage
- **Scatter Plot**: Interactive Chart.js visualization comparing your prediction against existing students
- **Color-coded Results**: Pink highlight for your prediction vs blue for training data

### 🗂️ Comprehensive Data Management
- **View All Data**: Browse complete training dataset in a formatted table
- **Add Custom Records**: Manually insert new student data to improve model accuracy
- **Delete Individual**: Remove specific records with confirmation dialogs
- **Delete All**: Clear entire dataset for fresh start
- **Reset Defaults**: One-click restore to 30 curated examples covering all performance levels

### 🎯 Smart Categorization
- **Auto-Tagging**: Students automatically categorized as:
  - 🟢 **Advanced** (≥85%)
  - 🟡 **Intermediate** (60-84%)
  - 🔴 **Basic** (<60%)
- **Distribution Stats**: Live dashboard showing count in each category
- **Visual Badges**: Color-coded category labels in data table

### 🎨 Premium User Experience
- **Glassmorphism UI**: Modern dark-mode design with blurred glass effects
- **Animated Backgrounds**: Dynamic floating globes for visual appeal
- **SweetAlert2**: Beautiful, responsive popups for all interactions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

**Backend:**
- Python 3.8+
- Django 4.0+
- Django REST Framework
- Scikit-Learn (Linear Regression)
- Pandas & NumPy

**Frontend:**
- HTML5 / CSS3 / JavaScript (ES6+)
- Chart.js (Data Visualization)
- SweetAlert2 (Interactive Alerts)
- Google Fonts (Outfit)

**Database:**
- SQLite (Development)

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Step 1: Clone/Download
```bash
cd "d:/ML PROJECT/StudentMarksPredictor"
```

### Step 2: Create Virtual Environment
```bash
python -m venv venv
```

### Step 3: Activate Virtual Environment

**Windows (PowerShell):**
```bash
.\venv\Scripts\activate
```

**Windows (CMD):**
```bash
venv\Scripts\activate.bat
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

### Step 4: Install Dependencies
```bash
pip install django djangorestframework pandas numpy scikit-learn django-cors-headers
```

### Step 5: Database Setup
```bash
python manage.py makemigrations
python manage.py migrate
```

### Step 6: Run Server
```bash
python manage.py runserver
```

### Step 7: Access Application
Open your browser and navigate to:
```
http://127.0.0.1:8000
```

## 🚀 Quick Start Guide

### 1️⃣ Initialize Training Data
- Navigate to **"Training Data"** tab
- Click **"Reset Default Data"** button
- This loads 30 pre-configured student records

### 2️⃣ Make Your First Prediction
- Go to **"Predictor"** tab
- Enter your parameters:
  - **Study Hours**: 5.5 (daily average)
  - **Attendance**: 85 (percentage)
  - **Assignments**: 7 (completed count)
- Click **"Predict Marks"**
- View your predicted score on the gauge and scatter plot

### 3️⃣ Add Custom Training Data
- Switch to **"Training Data"** tab
- Use the **"Add Training Data"** form
- Enter: Hours, Attendance, Assignments, Marks
- Click **"Add"**
- Model automatically retrains with new data

## 📖 API Reference

### Base URL
```
http://127.0.0.1:8000/api
```

### Endpoints

#### 1. Predict Marks
```http
POST /predict/
Content-Type: application/json

{
  "study_hours": 5.5,
  "attendance": 85,
  "assignments_completed": 7
}
```

**Response:**
```json
{
  "predicted_marks": 74.23,
  "graph_data": [
    {"study_hours": 8.5, "marks": 94, "attendance": 96},
    ...
  ]
}
```

#### 2. Get Training Data
```http
GET /training-data/
```

**Response:**
```json
[
  {
    "id": 1,
    "study_hours": 8.5,
    "attendance": 96,
    "assignments_completed": 10,
    "marks": 94,
    "timestamp": "2025-12-09T04:00:00Z"
  },
  ...
]
```

#### 3. Add Training Record
```http
POST /training-data/
Content-Type: application/json

{
  "study_hours": 6.0,
  "attendance": 80,
  "assignments_completed": 7,
  "marks": 75
}
```

#### 4. Delete Single Record
```http
DELETE /training-data/{id}/
```

#### 5. Reset to Defaults
```http
POST /reset-data/
```

**Response:**
```json
{
  "message": "Data reset to defaults and model retrained."
}
```

#### 6. Delete All Data
```http
POST /clear-data/
```

**Response:**
```json
{
  "message": "All training data deleted."
}
```

#### 7. Get Statistics
```http
GET /stats/
```

**Response:**
```json
{
  "total_students": 30,
  "avg_marks": 66.27,
  "avg_hours": 4.82,
  "basic": 9,
  "intermediate": 14,
  "advanced": 7
}
```

## 📁 Project Structure

```
StudentMarksPredictor/
├── student_predictor/          # Django project root
│   ├── settings.py            # Configuration (CORS, Templates, Static)
│   ├── urls.py                # Main URL routing
│   └── wsgi.py                # WSGI entry point
│
├── api/                       # Django app for ML & API
│   ├── models.py              # StudentData model
│   ├── serializers.py         # DRF serializers
│   ├── views.py               # API views (Predict, Stats, Reset, etc.)
│   ├── urls.py                # API URL patterns
│   └── ml_model.py            # ML logic (LinearRegression)
│
├── frontend/                  # Frontend static files
│   ├── index.html             # Main UI template
│   └── static/
│       ├── css/
│       │   └── styles.css     # Premium glassmorphism styles
│       └── js/
│           └── app.js         # Frontend logic & Chart.js
│
├── venv/                      # Virtual environment (not in git)
├── db.sqlite3                 # SQLite database
├── manage.py                  # Django management script
└── README.md                  # This file
```

## 🧮 ML Model Details

### Algorithm
**Linear Regression** (Scikit-Learn)

### Features (X)
1. `study_hours` - Daily study hours (0-24)
2. `attendance` - Class attendance percentage (0-100)
3. `assignments_completed` - Number of assignments done (0-10)

### Target (y)
`marks` - Student marks percentage (0-100)

### Training Process
1. Model trains automatically when:
   - Server starts (if data exists)
   - New record is added
   - Record is deleted
   - Data is reset
2. Uses all available records from database
3. Applies `np.clip(prediction, 0, 100)` to bound results

### Edge Cases Handled
- Low hours + High attendance/assignments → Realistic low-medium marks (50-60%)
- High hours + Low attendance/assignments → Medium-high marks (75-78%)
- Model learns that **study hours** is the primary factor

## 🎯 Use Cases

1. **Students**: Predict expected marks based on current study habits
2. **Educators**: Analyze correlation between effort and performance
3. **Researchers**: Study ML predictions with custom training datasets
4. **Developers**: Learn full-stack ML web app development

## 🐛 Known Issues & Fixes

### Issue: Predictions >100%
**Solution**: Added `np.clip()` in `ml_model.py` to cap predictions at 100%

### Issue: Predictor works with no data
**Solution**: Added `togglePredictorState()` to disable form when `total_students === 0`

### Issue: Model extrapolates incorrectly
**Solution**: Added edge-case training examples for low hours + high attendance

## 🚧 Future Enhancements

- [ ] Add more ML algorithms (Polynomial Regression, Random Forest)
- [ ] Export predictions to CSV
- [ ] User authentication & personalized predictions
- [ ] Deployment guide (Heroku, AWS, etc.)
- [ ] Model performance metrics (R², MAE, RMSE)

## 📄 License

This project is open-source and available for educational purposes.

## 👤 Author

Built as a Machine Learning demonstration project.

## 🙏 Acknowledgments

- Chart.js for beautiful data visualization
- SweetAlert2 for elegant user interactions
- Scikit-Learn for powerful ML capabilities
