from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from accounts.views import UserViewSet, RegisterView
from courses.views import CourseViewSet, ModuleViewSet, LessonViewSet
from live_classes.views import LiveClassViewSet
from quizzes.views import QuizViewSet, QuestionViewSet
from assignments.views import AssignmentViewSet, SubmissionViewSet
from certificates.views import CertificateViewSet
from analytics.views import AnalyticsOverviewView

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'courses', CourseViewSet)
router.register(r'modules', ModuleViewSet)
router.register(r'lessons', LessonViewSet)
router.register(r'live-classes', LiveClassViewSet)
router.register(r'quizzes', QuizViewSet)
router.register(r'questions', QuestionViewSet)
router.register(r'assignments', AssignmentViewSet)
router.register(r'submissions', SubmissionViewSet)
router.register(r'certificates', CertificateViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/v1/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/v1/auth/register/', RegisterView.as_view(), name='auth_register'),
    path('api/v1/analytics/overview/', AnalyticsOverviewView.as_view(), name='analytics_overview'),
    path('api/v1/', include(router.urls)),
]
