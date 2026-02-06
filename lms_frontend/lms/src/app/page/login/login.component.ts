import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
  this.auth.login(this.email, this.password).subscribe({
    next: () => {
      const role = this.auth.getUserRole();

      if (role === 'User') {
        this.router.navigate(['/books']);
      } else if (role === 'Admin') {
        this.router.navigate(['/admin/booklist']);
      } else {
        // fallback (optional)
        this.router.navigate(['/']);
      }
    },
    error: () => this.error = 'Invalid credentials'
  });
}

}






//------------------------------------------------------------//not showing password in payload logic -------------------------------------------------------

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { AuthService } from '../../auth.service';
// import { Router } from '@angular/router';

// @Component({
//   standalone: true,
//   selector: 'app-login',
//   imports: [CommonModule, FormsModule],
//   template: `
//     <div class="container mt-5">
//       <h3>Login</h3>
//       <form (ngSubmit)="login()" #loginForm="ngForm">
//         <div class="mb-3">
//           <label for="email" class="form-label">Email</label>
//           <input type="email" id="email" class="form-control" [(ngModel)]="email" name="email" required>
//         </div>

//         <div class="mb-3">
//           <label for="password" class="form-label">Password</label>
//           <input type="password" id="password" class="form-control" [(ngModel)]="password" name="password" required>
//         </div>

//         <button type="submit" class="btn btn-primary" [disabled]="!loginForm.form.valid">Login</button>
//       </form>

//       <div *ngIf="error" class="alert alert-danger mt-3">{{ error }}</div>
//     </div>
//   `,
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   email = '';
//   password = '';
//   error = '';

//   constructor(private auth: AuthService, private router: Router) {}

//   login() {
//   const maskedPassword = btoa(this.password); // encode password

//   this.auth.login(this.email, maskedPassword).subscribe({
//     next: () => this.router.navigate(['/']),
//     error: () => this.error = 'Invalid credentials'
//   });
// }

// }
