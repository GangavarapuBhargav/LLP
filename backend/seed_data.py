import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User
from courses.models import Course, Module, Lesson, Enrollment
from live_classes.models import LiveClass
from quizzes.models import Quiz, Question
from assignments.models import Assignment, Submission
from certificates.models import Certificate
from django.utils import timezone
from datetime import timedelta

def seed():
    print("🌱 Clearing existing data and seeding fresh, high-quality Lingora production dataset...")

    # Clear previous records
    Certificate.objects.all().delete()
    Submission.objects.all().delete()
    Assignment.objects.all().delete()
    Question.objects.all().delete()
    Quiz.objects.all().delete()
    LiveClass.objects.all().delete()
    Enrollment.objects.all().delete()
    Lesson.objects.all().delete()
    Module.objects.all().delete()
    Course.objects.all().delete()
    User.objects.all().delete()

    # 1. Users Setup
    admin_user = User.objects.create_user(
        email='admin@lingora.com',
        password='admin123',
        name='Sarah Chen (Admin)',
        role='admin',
        is_approved=True,
        profile_picture='https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
        bio='Chief Academic Officer and System Admin at Lingora.'
    )
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.save()

    # Teachers
    teacher_elena = User.objects.create_user(
        email='elena.rostova@lingora.com',
        password='teacher123',
        name='Dr. Elena Rostova',
        role='teacher',
        is_approved=True,
        target_language='German',
        profile_picture='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
        bio='PhD in Applied Linguistics from Heidelberg University. 12 years experience teaching German immersion.'
    )

    teacher_kenji = User.objects.create_user(
        email='kenji.sato@lingora.com',
        password='teacher123',
        name='Kenji Sato',
        role='teacher',
        is_approved=True,
        target_language='Japanese',
        profile_picture='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
        bio='Certified JLPT Instructor & Business Japanese Specialist based in Tokyo.'
    )

    teacher_camille = User.objects.create_user(
        email='camille.laurent@lingora.com',
        password='teacher123',
        name='Camille Laurent',
        role='teacher',
        is_approved=True,
        target_language='French',
        profile_picture='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        bio='Parisian native phonetics expert specializing in B2/C1 accent reduction & literature.'
    )

    teacher_carlos = User.objects.create_user(
        email='carlos.rivera@lingora.com',
        password='teacher123',
        name='Carlos Rivera',
        role='teacher',
        is_approved=True,
        target_language='Spanish',
        profile_picture='https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
        bio='Former DELE examiner and conversational Spanish coach with 15k+ hours taught.'
    )

    # Students
    bhargav = User.objects.create_user(
        email='bhargav@lingora.com',
        password='student123',
        name='Bhargav Gangavarapu',
        role='student',
        streak_count=7,
        target_language='German',
        profile_picture='https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'
    )

    sophia = User.objects.create_user(
        email='sophia.chen@example.com',
        password='student123',
        name='Sophia Chen',
        role='student',
        streak_count=14,
        target_language='Japanese',
        profile_picture='https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
    )

    marcus = User.objects.create_user(
        email='marcus.vance@example.com',
        password='student123',
        name='Marcus Vance',
        role='student',
        streak_count=3,
        target_language='Spanish',
        profile_picture='https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250'
    )

    # 2. Courses Dataset
    c_german = Course.objects.create(
        title='Master German: Complete B1 Immersion',
        slug='master-german-b1',
        language='German',
        flag='🇩🇪',
        level='Intermediate',
        description='Master practical conversational German, advanced clause structures, modal verb nuances, and professional vocabulary for working in DACH regions.',
        instructor=teacher_elena,
        thumbnail='https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&q=80&w=600',
        rating=4.92,
        featured=True
    )

    c_japanese = Course.objects.create(
        title='Conversational Japanese for Professionals',
        slug='conversational-japanese-b2',
        language='Japanese',
        flag='🇯🇵',
        level='Intermediate',
        description='Learn business etiquette, essential Kanji, polite speech forms (Keigo), and daily dialogue in corporate Tokyo environments.',
        instructor=teacher_kenji,
        thumbnail='https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600',
        rating=4.95,
        featured=True
    )

    c_french = Course.objects.create(
        title='French Fluency: Grammar, Accent & Speech',
        slug='french-fluency-b2',
        language='French',
        flag='🇫🇷',
        level='Advanced',
        description='Perfect your Parisian pronunciation, literary tenses, idiom mastery, and rapid listening comprehension with native audio tracks.',
        instructor=teacher_camille,
        thumbnail='https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600',
        rating=4.88,
        featured=True
    )

    c_spanish = Course.objects.create(
        title='Spanish for Global Business & Travel',
        slug='spanish-global-business',
        language='Spanish',
        flag='🇪🇸',
        level='Beginner',
        description='Empower your vocabulary across Spain and Latin America with real-world roleplay scenarios and listening exercises.',
        instructor=teacher_carlos,
        thumbnail='https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=600',
        rating=4.97,
        featured=True
    )

    # 3. Modules & Lessons for German Course
    g_m1 = Module.objects.create(course=c_german, title='Module 1: Word Order & Clause Foundations', order=1)
    g_l1 = Lesson.objects.create(module=g_m1, title='Lesson 1: Introduction to Main vs Subordinate Clauses', duration='12:40', order=1)
    g_l2 = Lesson.objects.create(module=g_m1, title='Lesson 2: Modal Verbs in Past Tense (Könnten, Mussten)', duration='15:10', order=2)
    g_l3 = Lesson.objects.create(module=g_m1, title='Lesson 3: Subordinate Clauses with Weil, Dass & Obwohl', duration='18:25', order=3)

    g_m2 = Module.objects.create(course=c_german, title='Module 2: Advanced Cases & Konjunktiv II', order=2)
    g_l4 = Lesson.objects.create(module=g_m2, title='Lesson 4: Dative Case Prepositions in Business', duration='20:15', order=1)
    g_l5 = Lesson.objects.create(module=g_m2, title='Lesson 5: Polite Konjunktiv II Requests', duration='16:30', order=2)

    # Modules & Lessons for Japanese Course
    j_m1 = Module.objects.create(course=c_japanese, title='Module 1: Keigo & Business Protocol', order=1)
    j_l1 = Lesson.objects.create(module=j_m1, title='Lesson 1: Sonkeigo (Respectful Speech)', duration='14:20', order=1)
    j_l2 = Lesson.objects.create(module=j_m1, title='Lesson 2: Meishi Kōkan (Business Card Exchange)', duration='11:50', order=2)

    # 4. Enrollments & Realistic Completion Rates
    Enrollment.objects.create(student=bhargav, course=c_german, progress=68, completed=False)
    Enrollment.objects.create(student=bhargav, course=c_japanese, progress=35, completed=False)
    Enrollment.objects.create(student=bhargav, course=c_spanish, progress=100, completed=True)

    Enrollment.objects.create(student=sophia, course=c_japanese, progress=85, completed=False)
    Enrollment.objects.create(student=sophia, course=c_french, progress=40, completed=False)

    Enrollment.objects.create(student=marcus, course=c_spanish, progress=92, completed=False)

    # 5. Live Classes
    LiveClass.objects.create(
        title='German B1 Live Speaking Clinic: Conversational Fluency',
        course=c_german,
        instructor=teacher_elena,
        scheduled_time=timezone.now() + timedelta(minutes=25),
        duration_minutes=60,
        meeting_link='https://meet.jit.si/Lingora-German-B1-Clinic-101',
        max_participants=25,
        status='scheduled'
    )

    LiveClass.objects.create(
        title='Japanese Kanji & Business Etiquette Workshop',
        course=c_japanese,
        instructor=teacher_kenji,
        scheduled_time=timezone.now() + timedelta(hours=18),
        duration_minutes=45,
        meeting_link='https://meet.jit.si/Lingora-Japanese-Kanji-102',
        max_participants=30,
        status='scheduled'
    )

    # 6. Quizzes & Questions
    q_german = Quiz.objects.create(
        title='German B1 Grammar & Modal Verbs Check',
        course=c_german,
        duration_minutes=15,
        pass_score=80
    )

    Question.objects.create(
        quiz=q_german,
        text='Which sentence correctly uses the Konjunktiv II for a polite request?',
        answer_index=1,
        explanation='"Könnten Sie..." is the standard polite Konjunktiv II form of können.',
        options=['Ich will bitte ein Wasser haben.', 'Könnten Sie mir bitte ein Wasser bringen?', 'Sie bringen mir ein Wasser jetzt.', 'Ich habe ein Wasser getrunken.']
    )

    Question.objects.create(
        quiz=q_german,
        text='Translate: "Although it was raining, we went for a walk."',
        answer_index=0,
        explanation='"Obwohl" introduces a concessive clause pushing the verb to the end.',
        options=['Obwohl es regnete, gingen wir spazieren.', 'Weil es regnete, gingen wir spazieren.', 'Damit es regnet, gehen wir.', 'Dass es regnet, gehen wir.']
    )

    # 7. Assignments & Submissions
    a_german = Assignment.objects.create(
        title='German Essay #3: Mein Traumurlaub in Bayern',
        course=c_german,
        description='Write a 250-word essay describing your dream vacation using subordinate clauses (weil, obwohl, dass).',
        due_date=timezone.now() + timedelta(days=3),
        max_score=100
    )

    Submission.objects.create(
        assignment=a_german,
        student=bhargav,
        text_submission='Ich möchte nach Bayern reisen, weil die Alpen sehr schön sind. Obwohl das Wetter kalt sein kann, werde ich wandern...',
        score=95,
        feedback='Ausgezeichnet! Great word order with weil and obwohl clauses.',
        status='graded'
    )

    # 8. Certificate
    Certificate.objects.create(
        certificate_code='CERT-LINGORA-8821',
        student=bhargav,
        course=c_spanish,
        grade='Distinction',
        score_percentage=98
    )

    print("✅ Brand-new production dataset successfully created!")
    print("   - 3 User Roles (Student, Teacher, Admin)")
    print("   - 4 High-Quality Courses with Modules & Lessons")
    print("   - Realistic Student Enrollments with Completion Rates (68%, 35%, 100%)")
    print("   - Live Speaking Clinics, Quizzes, Assignments, and Verified Certificates")

if __name__ == '__main__':
    seed()
