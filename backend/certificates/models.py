from django.db import models
from accounts.models import User
from courses.models import Course

class Certificate(models.Model):
    certificate_code = models.CharField(max_length=50, unique=True)
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='certificates')
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    issue_date = models.DateField(auto_now_add=True)
    grade = models.CharField(max_length=50, default='Distinction')
    score_percentage = models.IntegerField(default=95)

    def __str__(self):
        return f"{self.certificate_code} - {self.student.name}"
