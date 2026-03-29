from rest_framework import viewsets, permissions, status, views
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth.models import User
from .models import Habit
from .serializers import HabitSerializer, UserSerializer
from datetime import date, timedelta

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        if 'email' in attrs and not attrs.get('username'):
            try:
                user = User.objects.get(email=attrs['email'])
                attrs['username'] = user.username
            except User.DoesNotExist:
                pass

        return super().validate(attrs)

class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer

class RegisterView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        # For simplicity, using email as username if not provided
        data = request.data.copy()
        if 'email' in data and 'username' not in data:
            data['username'] = data['email']
            
        serializer = UserSerializer(data=data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': serializer.data,
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class GuestLoginView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        
        user, created = User.objects.get_or_create(username='guest_user', defaults={'email': 'guest@momentum.local'})
        if created:
            user.set_unusable_password()
            user.save()
            
           
            Habit.objects.create(user=user, name="Reading", streak=6, last_completed_date=date.today() - timedelta(days=1))
            Habit.objects.create(user=user, name="Water", streak=1)
            Habit.objects.create(user=user, name="Workout", streak=2, last_completed_date=date.today())
            Habit.objects.create(user=user, name="Meditation", streak=5)
            
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': {'username': user.username, 'email': user.email},
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'is_guest': True
        })

class HabitViewSet(viewsets.ModelViewSet):
    serializer_class = HabitSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Habit.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CompleteHabitView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            habit = Habit.objects.get(pk=pk, user=request.user)
        except Habit.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

        today = date.today()
        
        if habit.last_completed_date == today:
            return Response({"error": "Already completed today"}, status=status.HTTP_400_BAD_REQUEST)
            
        if habit.last_completed_date == today - timedelta(days=1):
            habit.streak += 1
        else:
           
            habit.streak = 1
            
        habit.last_completed_date = today
        habit.save()
        
        return Response(HabitSerializer(habit).data)
