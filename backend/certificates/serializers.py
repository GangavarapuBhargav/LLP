from rest_framework import serializers
from .models import Certificate

class CertificateSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    course_name = serializers.CharField(source='course.title', read_only=True)
    instructor = serializers.CharField(source='course.instructor.name', read_only=True)

    class Meta:
        model = Certificate
        fields = '__all__'
