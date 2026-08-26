from django.db import models
from accounts.models import User
from courses.models import Course

class LiveClass(models.Model):
    title = models.CharField(max_length=255)
    course = models.ForeignKey(Course, on_delete=models.SET_NULL, null=True, blank=True)
    instructor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='hosted_live_classes')
    scheduled_time = models.DateTimeField()
    duration_minutes = models.IntegerField(default=60)
    meeting_link = models.URLField()
    max_participants = models.IntegerField(default=25)
    status = models.CharField(max_length=20, default='scheduled')

    def __str__(self):
        return f"{self.title} by {self.instructor.name}"
