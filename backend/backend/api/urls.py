from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import RegisterView, GuestLoginView, HabitViewSet, CompleteHabitView, EmailTokenObtainPairView

router = DefaultRouter()
router.register(r'habits', HabitViewSet, basename='habit')

urlpatterns = [
    path('auth/login/', EmailTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/guest/', GuestLoginView.as_view(), name='auth_guest'),
    path('habits/<int:pk>/complete/', CompleteHabitView.as_view(), name='habit-complete'),
    path('', include(router.urls)),
]
