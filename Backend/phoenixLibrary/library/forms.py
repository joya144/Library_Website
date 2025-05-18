from django import forms
from django.contrib.auth.forms import UserCreationForm
from library.models import CustomUser
from django.core.exceptions import ValidationError
import re

class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(
        required=True,
        widget=forms.EmailInput(attrs={"placeholder": "Your email"}),
        help_text="Enter a valid Gmail address (e.g., example@gmail.com)"
        
    )
    name = forms.CharField(
        max_length=100,
        required=True,
        widget=forms.TextInput(attrs={"placeholder": "Your name"})
    )
    password1 = forms.CharField(
        label="Password",
        widget=forms.PasswordInput(attrs={"placeholder": "New Password"})
    )

    password2 = forms.CharField(
        label="Confirm Password",
        widget=forms.PasswordInput(attrs={"placeholder": "Confirm Password"})
    )
    is_admin = forms.BooleanField(required=False, label="Register as Admin")
    

    class Meta:
        model = CustomUser
        fields = ('name', 'email', 'password1', 'password2', 'is_admin')

    def clean_password2(self):
        password1 = self.cleaned_data.get("password1")
        password2 = self.cleaned_data.get("password2")

        if password1 != password2:
            raise ValidationError("Passwords do not match.")

        
        if len(password1) < 8:
                raise ValidationError( "Password must be at least 8 characters long")


        
        if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password1):
            raise ValidationError("Password must contain at least one special character")

        return password2



    def clean_email(self):
        email = self.cleaned_data.get('email')
        if not email.endswith('@gmail.com'):
            raise forms.ValidationError("Please enter a valid Gmail address.")
        if CustomUser.objects.filter(email=email).exists():
            raise forms.ValidationError("This email is already registered.")
        return email

    def clean_name(self):
        name = self.cleaned_data.get('name')
        if CustomUser.objects.filter(name=name).exists():
            raise forms.ValidationError("This username is already taken.")
        return name

    def save(self, commit=True):
        user = super().save(commit=False)
        user.username = self.cleaned_data['email']  # Use email as username
        user.role = 'admin' if self.cleaned_data['is_admin'] else 'user'
        if commit:
            user.save()
        return user
    

class LoginForm(forms.Form):
    email = forms.EmailField(
        required=True ,
        widget=forms.EmailInput(attrs={"placeholder": "Your email"})
    )
    password = forms.CharField(
        widget=forms.PasswordInput(attrs={"placeholder": "Password"}),
        required=True
    )
    remember_me = forms.BooleanField(label="Remember me  ", required=False)

    

    def clean_email(self):
        email = self.cleaned_data.get('email')
        if not email.endswith('@gmail.com'):
            raise forms.ValidationError("Please enter a valid Gmail address.")
        return email
    


class ForgetPasswordForm(forms.Form):
    email = forms.EmailField(
        required=True,
        widget=forms.EmailInput(attrs={"placeholder": "Your email", "autofocus": True}),
    )
    new_password = forms.CharField(
        required=True,
        widget=forms.PasswordInput(attrs={"placeholder": "New Password"}),
    )
    confirm_password = forms.CharField(
        required=True,
        widget=forms.PasswordInput(attrs={"placeholder": "Confirm Password"}),
        label="Confirm Password"
    )

    def clean_email(self):
        email = self.cleaned_data.get("email")
        if not email.endswith('@gmail.com'):
            raise forms.ValidationError("Please enter a valid Gmail address.")
        return email

    def clean(self):
        cleaned_data = super().clean()
        new_password = cleaned_data.get("new_password")
        confirm_password = cleaned_data.get("confirm_password")
        if new_password and confirm_password and new_password != confirm_password:
            self.add_error('confirm_password', "Passwords do not match")

        if len(new_password) < 8:
                self.add_error('new_password', "Password must be at least 8 characters long")

       
        if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", new_password):
            self.add_error('new_password', "Password must contain at least one special character")
