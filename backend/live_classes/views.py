from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import LiveClass
from .serializers import LiveClassSerializer

class LiveClassViewSet(viewsets.ModelViewSet):
    queryset = LiveClass.objects.all()
    serializer_class = LiveClassSerializer
    permission_classes = [AllowAny]
