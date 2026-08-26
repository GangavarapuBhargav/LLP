from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Certificate
from .serializers import CertificateSerializer

class CertificateViewSet(viewsets.ModelViewSet):
    queryset = Certificate.objects.all()
    serializer_class = CertificateSerializer
    permission_classes = [AllowAny]
    lookup_field = 'certificate_code'
