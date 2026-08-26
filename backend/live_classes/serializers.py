from rest_framework import serializers
from .models import LiveClass

class LiveClassSerializer(serializers.ModelSerializer):
    instructor_name = serializers.CharField(source='instructor.name', read_only=True)
    instructor_avatar = serializers.CharField(source='instructor.profile_picture', read_only=True)
    course_name = serializers.CharField(source='course.title', read_only=True)

    class Meta:
        model = LiveClass
        fields = '__all__'
