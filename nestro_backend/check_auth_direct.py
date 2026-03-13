import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'nestro_backend.settings')
django.setup()

from users.models import User
from django.contrib.auth import authenticate

try:
    email = 'admin@nestro.com'
    password = 'Darbhagudem@1'
    
    u = User.objects.get(email=email)
    print(f"User email: {u.email}")
    print(f"User username: {u.username}")
    print(f"User is_active: {u.is_active}")
    
    auth_email = authenticate(username=email, password=password)
    print(f"Auth with email: {auth_email is not None}")
    
    auth_username = authenticate(username=u.username, password=password)
    print(f"Auth with username: {auth_username is not None}")
    
except User.DoesNotExist:
    print(f"User {email} NOT found")
except Exception as e:
    print(f"Error: {e}")
