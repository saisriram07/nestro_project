import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'nestro_backend.settings')
django.setup()

from users.models import User

email = 'ksaisriram2003@gmail.com'
password = 'Darbhagudem@1'

if not User.objects.filter(email=email).exists():
    User.objects.create_user(
        email=email,
        username=email,
        password=password,
        name='K Sriram',
        phone='9876543210',
        is_staff=True,
        is_superuser=True
    )
    print(f"User {email} created successfully")
else:
    u = User.objects.get(email=email)
    u.set_password(password)
    u.save()
    print(f"User {email} already exists, password updated")
