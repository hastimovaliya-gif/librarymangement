import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  error = '';

  registerForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  register() {
    if (this.registerForm.invalid) {
      this.error = 'Please fill all fields correctly';
      return;
    }



    const { fullName, email, password, role } = this.registerForm.value!;

    if (!fullName || !email || !password || !role) {
      this.error = 'All fields are required';
      return;
    }

    // Call AuthService
    this.auth.register(email, password, fullName, role).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err: any) => {
        console.error(err);
        this.error = err.error?.message || 'Registration failed';
      }
    });
  }
}
