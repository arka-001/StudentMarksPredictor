from django.db import models

class StudentData(models.Model):
    study_hours = models.FloatField(help_text="Number of hours studied")
    attendance = models.FloatField(help_text="Attendance percentage (0-100)")
    assignments_completed = models.IntegerField(help_text="Number of assignments completed")
    marks = models.FloatField(help_text="Marks obtained")
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Marks: {self.marks} | Hours: {self.study_hours}"
