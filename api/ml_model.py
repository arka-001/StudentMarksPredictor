import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from .models import StudentData

class MarkPredictor:
    def __init__(self):
        self.model = LinearRegression()
        self.is_trained = False

    def get_training_data(self):
        data = list(StudentData.objects.all().values('study_hours', 'attendance', 'assignments_completed', 'marks'))
        if not data:
            return None
        df = pd.DataFrame(data)
        return df

    def train(self):
        df = self.get_training_data()
        if df is None or len(df) < 2:
            self.is_trained = False
            return False
        
        X = df[['study_hours', 'attendance', 'assignments_completed']]
        y = df['marks']
        self.model.fit(X, y)
        self.is_trained = True
        return True

    def predict(self, study_hours, attendance, assignments_completed):
        if not self.is_trained:
            if not self.train():
                return None # Not enough data to train/predict
        
        input_data = np.array([[study_hours, attendance, assignments_completed]])
        prediction = self.model.predict(input_data)
        # Clamp prediction to valid range (0-100%)
        return float(np.clip(prediction[0], 0, 100))

    def reset_defaults(self):
        StudentData.objects.all().delete()
        # Seed default data with diverse, realistic examples
        defaults = [
            # High performers (>90%)
            {'study_hours': 8.5, 'attendance': 96, 'assignments_completed': 10, 'marks': 94},
            {'study_hours': 9.0, 'attendance': 98, 'assignments_completed': 10, 'marks': 97},
            {'study_hours': 7.5, 'attendance': 92, 'assignments_completed': 9, 'marks': 89},
            {'study_hours': 8.0, 'attendance': 94, 'assignments_completed': 10, 'marks': 91},
            {'study_hours': 9.5, 'attendance': 99, 'assignments_completed': 10, 'marks': 99},
            {'study_hours': 7.0, 'attendance': 88, 'assignments_completed': 8, 'marks': 86},

            # Above Average (75-90%)
            {'study_hours': 6.5, 'attendance': 85, 'assignments_completed': 8, 'marks': 82},
            {'study_hours': 6.0, 'attendance': 82, 'assignments_completed': 7, 'marks': 78},
            {'study_hours': 5.5, 'attendance': 80, 'assignments_completed': 7, 'marks': 76},
            {'study_hours': 7.0, 'attendance': 86, 'assignments_completed': 9, 'marks': 85},
            {'study_hours': 6.2, 'attendance': 84, 'assignments_completed': 8, 'marks': 80},

            # Average (60-75%)
            {'study_hours': 5.0, 'attendance': 78, 'assignments_completed': 6, 'marks': 72},
            {'study_hours': 4.5, 'attendance': 75, 'assignments_completed': 6, 'marks': 68},
            {'study_hours': 4.0, 'attendance': 72, 'assignments_completed': 5, 'marks': 65},
            {'study_hours': 5.2, 'attendance': 76, 'assignments_completed': 7, 'marks': 74},
            {'study_hours': 4.8, 'attendance': 74, 'assignments_completed': 6, 'marks': 70},

            # Below Average (45-60%)
            {'study_hours': 3.5, 'attendance': 68, 'assignments_completed': 4, 'marks': 58},
            {'study_hours': 3.0, 'attendance': 65, 'assignments_completed': 4, 'marks': 55},
            {'study_hours': 2.5, 'attendance': 62, 'assignments_completed': 3, 'marks': 48},
            {'study_hours': 3.2, 'attendance': 66, 'assignments_completed': 5, 'marks': 56},

            # Low performers (<45%)
            {'study_hours': 2.0, 'attendance': 55, 'assignments_completed': 2, 'marks': 42},
            {'study_hours': 1.5, 'attendance': 50, 'assignments_completed': 1, 'marks': 35},
            {'study_hours': 1.0, 'attendance': 45, 'assignments_completed': 1, 'marks': 28},
            {'study_hours': 0.5, 'attendance': 40, 'assignments_completed': 0, 'marks': 15},
            {'study_hours': 0.0, 'attendance': 30, 'assignments_completed': 0, 'marks': 5},
            
            # Edge cases - low hours but high attendance/assignments (to teach model study hours matter most)
            {'study_hours': 2.0, 'attendance': 95, 'assignments_completed': 10, 'marks': 52},
            {'study_hours': 1.5, 'attendance': 90, 'assignments_completed': 9, 'marks': 45},
            {'study_hours': 3.0, 'attendance': 98, 'assignments_completed': 10, 'marks': 60},
            
            # Edge cases - high hours but low attendance/assignments
            {'study_hours': 8.0, 'attendance': 60, 'assignments_completed': 4, 'marks': 75},
            {'study_hours': 7.5, 'attendance': 65, 'assignments_completed': 5, 'marks': 78},
        ]
        
        for d in defaults:
            StudentData.objects.create(**d)
        
        self.train()
