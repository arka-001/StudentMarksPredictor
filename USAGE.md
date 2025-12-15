# 📘 Usage Guide - Student Marks Predictor

## Table of Contents
1. [Getting Started](#getting-started)
2. [Making Predictions](#making-predictions)
3. [Managing Training Data](#managing-training-data)
4. [Understanding Results](#understanding-results)
5. [Best Practices](#best-practices)

## Getting Started

### First Time Setup
1. Start the server: `python manage.py runserver`
2. Open browser: `http://127.0.0.1:8000`
3. Navigate to **"Training Data"** tab
4. Click **"Reset Default Data"** to load 30 sample records

## Making Predictions

### How to Predict Your Marks

1. **Navigate to Predictor Tab**
   - Click "Predictor" button in the header

2. **Enter Your Study Details**
   - **Study Hours**: How many hours you study daily (0-24)
     - Example: 5.5 hours
   - **Attendance**: Your class attendance percentage (0-100)
     - Example: 85%
   - **Assignments Completed**: How many assignments you've finished (0-10)
     - Example: 7

3. **Click "Predict Marks"**

4. **View Results**
   - **Gauge Chart**: Shows your predicted percentage
   - **Scatter Plot**: Your prediction (pink dot) vs other students (blue dots)
   - **Alert Popup**: Confirmation with exact percentage

### Example Scenarios

#### High Performer
```
Study Hours: 8.5
Attendance: 95%
Assignments: 10
Expected: ~92-95%
```

#### Average Student
```
Study Hours: 5.0
Attendance: 78%
Assignments: 6
Expected: ~72%
```

#### Struggling Student
```
Study Hours: 2.0
Attendance: 55%
Assignments: 2
Expected: ~42%
```

## Managing Training Data

### View Training Data
- Navigate to **"Training Data"** tab
- Scroll through the table to see all records
- Each row shows: Hours, Attendance, Assignments, Marks, Category, Actions

### Add New Training Data

1. Find the **"Add Training Data"** form at the top
2. Fill in all 4 fields:
   - Hours (e.g., 6.5)
   - Attendance (e.g., 82)
   - Assignments (e.g., 8)
   - Marks (e.g., 80)
3. Click **"Add"**
4. Model automatically retrains with new data

**When to add data:**
- You have real student performance records
- You want to test specific scenarios
- You need more examples for a certain performance level

### Delete Individual Record
1. Find the student record in the table
2. Click the **"Delete"** button in the Action column
3. Confirm in the popup dialog
4. Record removed, model retrains

### Delete All Data
1. Click **"Delete All Data"** button (red)
2. Confirm the destructive action
3. All records deleted
4. Predictor automatically disables (shows warning)

### Reset to Defaults
1. Click **"Reset Default Data"** button
2. Confirm action
3. Database cleared and repopulated with 30 diverse examples
4. Model retrains

**Use this when:**
- You want to start fresh
- You've made too many custom changes
- Model predictions seem off

## Understanding Results

### Prediction Categories

The app categorizes students into 3 levels:

🟢 **Advanced (≥85%)**
- Study: 7+ hours daily
- Attendance: 88%+
- Assignments: 8-10
- Example: 8.5h, 96%, 10 assignments → 94%

🟡 **Intermediate (60-84%)**
- Study: 4-7 hours daily
- Attendance: 72-88%
- Assignments: 5-8
- Example: 6.0h, 82%, 7 assignments → 78%

🔴 **Basic (<60%)**
- Study: <4 hours daily
- Attendance: <72%
- Assignments: <5
- Example: 3.0h, 65%, 4 assignments → 55%

### Statistics Dashboard

Located at the top of Training Data tab:

- **Total Records**: Number of students in dataset
- **Avg Marks**: Mean marks across all students
- **Avg Hours**: Mean study hours
- **Advanced Count**: How many students scored ≥85%
- **Intermediate Count**: Students between 60-84%
- **Basic Count**: Students below 60%

## Best Practices

### For Accurate Predictions

1. **Use Realistic Training Data**
   - Don't add outliers (e.g., 1 hour study → 95% marks)
   - Keep data consistent with real-world scenarios

2. **Maintain Balanced Dataset**
   - Include examples from all performance levels
   - Don't over-represent one category

3. **Regular Model Retraining**
   - Add new data periodically
   - Remove outdated or incorrect records

### Understanding Model Limitations

1. **Linear Relationship Assumption**
   - Model assumes linear correlation between features and marks
   - Reality may be more complex

2. **Bounded Predictions**
   - Predictions capped at 0-100%
   - Extreme inputs may hit these bounds

3. **Data Quality Matters**
   - Garbage in = Garbage out
   - Model learns from training data patterns

### Troubleshooting

**Problem: Prediction shows "Insufficient Data"**
- **Solution**: Add training data or click "Reset Default Data"

**Problem: Predictions seem unrealistic**
- **Solution**: Review training data for outliers, consider resetting to defaults

**Problem: Form is disabled**
- **Solution**: You have 0 training records. Add data or reset defaults.

**Problem: Scatter plot not showing**
- **Solution**: Hard refresh page (Ctrl+F5), check browser console for errors

## Advanced Usage

### Testing Model Behavior

1. **Test Edge Case**: Low hours, high attendance
   ```
   Hours: 2, Attendance: 100%, Assignments: 10
   Expected: ~52% (model knows hours matter most)
   ```

2. **Test Edge Case**: High hours, low attendance
   ```
   Hours: 8, Attendance: 60%, Assignments: 4
   Expected: ~75% (hours compensate somewhat)
   ```

### Customizing for Specific Courses

1. Delete all data
2. Add records specific to your course:
   - Adjust assignment count range (0-15 instead of 0-10)
   - Adjust study hours based on course difficulty
3. Train custom model for your context

## Tips & Tricks

💡 **Tip**: Keep the default dataset as a backup before experimenting

💡 **Tip**: Use the scatter plot to identify outliers visually

💡 **Tip**: Category badges help quickly assess dataset balance

💡 **Tip**: Reset defaults if predictions become unpredictable after many custom additions
