from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from accounts.models import User
from courses.models import Course, Enrollment
from live_classes.models import LiveClass
from certificates.models import Certificate

class AnalyticsOverviewView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({
            'total_users': User.objects.count(),
            'students_count': User.objects.filter(role='student').count(),
            'teachers_count': User.objects.filter(role='teacher').count(),
            'courses_count': Course.objects.count(),
            'active_live_classes': LiveClass.objects.count(),
            'certificates_issued': Certificate.objects.count(),
            'language_distribution': [
                {'language': 'Spanish', 'learners': 3100000},
                {'language': 'English', 'learners': 2400000},
                {'language': 'French', 'learners': 1800000},
                {'language': 'Japanese', 'learners': 1500000},
                {'language': 'German', 'learners': 1200000},
            ]
        })
