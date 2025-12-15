from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import StudentData
from .serializers import StudentDataSerializer
from .ml_model import MarkPredictor
from django.db.models import Avg, Count

# Initialize ML Model
predictor = MarkPredictor()

class TrainingDataViewSet(viewsets.ModelViewSet):
    queryset = StudentData.objects.all().order_by('-timestamp')
    serializer_class = StudentDataSerializer

    def perform_create(self, serializer):
        serializer.save()
        predictor.train() # Retrain on new data

    def perform_destroy(self, instance):
        instance.delete()
        predictor.train() # Retrain on delete

class PredictView(APIView):
    def post(self, request):
        try:
            study_hours = float(request.data.get('study_hours'))
            attendance = float(request.data.get('attendance'))
            assignments_completed = int(request.data.get('assignments_completed'))
            
            predicted_marks = predictor.predict(study_hours, attendance, assignments_completed)
            
            if predicted_marks is None:
                 return Response({"error": "Not enough training data to predict."}, status=status.HTTP_400_BAD_REQUEST)

             # Prepare graph data (Scatter plot of existing data)
            all_data = StudentData.objects.all().values('study_hours', 'marks', 'attendance')
            
            return Response({
                "predicted_marks": round(predicted_marks, 2),
                "graph_data": list(all_data)
            })
        except (ValueError, TypeError):
             return Response({"error": "Invalid input data"}, status=status.HTTP_400_BAD_REQUEST)

class ResetDataView(APIView):
    def post(self, request):
        predictor.reset_defaults()
        return Response({"message": "Data reset to defaults and model retrained."})

class ClearDataView(APIView):
    def post(self, request):
        StudentData.objects.all().delete()
        predictor.train() # Retrain (will become untrained)
        return Response({"message": "All training data deleted."})

class StatsView(APIView):
    def get(self, request):
        total_students = StudentData.objects.count()
        avg_marks = StudentData.objects.aggregate(Avg('marks'))['marks__avg']
        avg_hours = StudentData.objects.aggregate(Avg('study_hours'))['study_hours__avg']
        
        # Category Counts
        basic = StudentData.objects.filter(marks__lt=60).count()
        intermediate = StudentData.objects.filter(marks__gte=60, marks__lt=85).count()
        advanced = StudentData.objects.filter(marks__gte=85).count()

        return Response({
            "total_students": total_students,
            "avg_marks": avg_marks,
            "avg_hours": avg_hours,
            "basic": basic,
            "intermediate": intermediate,
            "advanced": advanced
        })
