from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TrainingDataViewSet, PredictView, ResetDataView, StatsView, ClearDataView

router = DefaultRouter()
router.register(r'training-data', TrainingDataViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('predict/', PredictView.as_view(), name='predict'),
    path('reset-data/', ResetDataView.as_view(), name='reset-data'),
    path('clear-data/', ClearDataView.as_view(), name='clear-data'),
    path('stats/', StatsView.as_view(), name='stats'),
]
