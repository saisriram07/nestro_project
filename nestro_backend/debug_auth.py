from users.models import User
from django.contrib.auth import authenticate

try:
    u = User.objects.get(email='admin@nestro.com')
    print(f"Email: {u.email}")
    print(f"Username: {u.username}")
    print(f"IsActive: {u.is_active}")
    print(f"IsStaff: {u.is_staff}")
    print(f"IsSuperuser: {u.is_superuser}")
    
    # Test authentication with the password I set
    password = 'Darbhagudem@1'
    # Django authenticate expects 'username' but since we set USERNAME_FIELD = 'email', 
    # and LoginSerializer uses 'username=email', let's see which one works.
    
    auth_result = authenticate(username=u.email, password=password)
    print(f"Auth with email: {auth_result is not None}")
    
    auth_result_uname = authenticate(username=u.username, password=password)
    print(f"Auth with username: {auth_result_uname is not None}")

except User.DoesNotExist:
    print("User admin@nestro.com NOT found")
except Exception as e:
    print(f"Error: {e}")
