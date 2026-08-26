from django.db import models
from courses.models import Course, Lesson

class Quiz(models.Model):
    title = models.CharField(max_length=255)
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='quizzes')
    duration_minutes = models.IntegerField(default=15)
    pass_score = models.IntegerField(default=80)

    def __str__(self):
        return self.title

class Question(models.Model):
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='questions')
    text = models.TextField()
    explanation = models.TextField(blank=True)
    answer_index = models.IntegerField(default=0)
    options = models.JSONField(default=list)

    def __str__(self):
        return self.text[:50]
