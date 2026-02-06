import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class RolesGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    // 1️⃣ not logged in
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    // 2️⃣ allowed roles from route (ARRAY)
    const allowedRoles: string[] = route.data['role'];

    // 3️⃣ user role from token
    const userRole = this.authService.getUserRole()?.toLowerCase();

    if (!userRole) {
      this.router.navigate(['/login']);
      return false;
    }

    // 4️⃣ allow if role matches
    if (!allowedRoles || allowedRoles.includes(userRole)) {
      return true;
    }

    // 5️⃣ role mismatch → redirect
    if (userRole === 'admin') {
      this.router.navigate(['/admin/booklist']);
    } else {
      this.router.navigate(['/books']);
    }

    return false;
  }
}
