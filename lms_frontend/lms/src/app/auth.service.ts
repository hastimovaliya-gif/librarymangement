import { Inject, Injectable,PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5100/api/auth';

  constructor(private http: HttpClient ,@Inject(PLATFORM_ID) private platformId: Object) {}

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(
      `${this.apiUrl}/login`,
      { email, password }
    ).pipe(
      tap(res => localStorage.setItem('token', res.token))
    );
  }

  register(email: string, password: string, fullName: string , role: string) {
  return this.http.post(
    `${this.apiUrl}/register`,
    { fullName, email, password, role }  // matches RegisterDto
  );
}


  logout() {
    if(isPlatformBrowser(this.platformId))
    {
      localStorage.removeItem('token');
      console.log('User logged out');
    }
    
    return null;
  }
  
  getToken() {
    if(isPlatformBrowser(this.platformId))
      { 
        
        console.log('Token retrieved');
        return localStorage.getItem('token'); 
      }
    return null;
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;
    
    const payload = JSON.parse(atob(token.split('.')[1]));
    var Role =  payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    console.log('Token payload:', payload);
    console.log('User role retrieved:', Role);
     return payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isUser(): boolean {
    return this.getUserRole() === 'User';
  }

  isAdmin(): boolean {
    return this.getUserRole() === 'Admin';
  }

  getEmail(): any {
      
    if(!isPlatformBrowser(this.platformId)) return null;
    const token = this.getToken();
    if(!token) return null;

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'];
  }


  getUser() {
  if (!isPlatformBrowser(this.platformId)) return null;

  const token = this.getToken();
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));

    return {
      email: payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'],
      role: payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
    };
  } catch (err) {
    console.error('Invalid token', err);
    return null;
  }
}
}










//------------------------------------------------------------//not showing password in payload logic -------------------------------------------------------

// import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
// import { tap } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class AuthService {
//   private apiUrl = 'http://localhost:5100/api/auth';

//   constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {}

//   // Login using Form Data (x-www-form-urlencoded)
//   login(email: string, maskedPassword: string) {
//   // Send password in a header instead of body
//   return this.http.post<{ token: string }>(
//     `${this.apiUrl}/login`,
//     { email }, // only email in payload
//     { headers: { 'X-Password': maskedPassword } } // password hidden from usual payload
//   ).pipe(
//     tap(res => localStorage.setItem('token', res.token))
//   );
// }


//   // Register stays JSON
//   register(email: string, password: string, fullName: string, role: string) {
//     return this.http.post(
//       `${this.apiUrl}/register`,
//       { fullName, email, password, role }
//     );
//   }

//   logout() {
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('token');
//       console.log('User logged out');
//     }
//     return null;
//   }

//   getToken() {
//     if (isPlatformBrowser(this.platformId)) {
//       return localStorage.getItem('token');
//     }
//     return null;
//   }

//   getUserRole(): string | null {
//     const token = this.getToken();
//     if (!token) return null;

//     const payload = JSON.parse(atob(token.split('.')[1]));
//     const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
//     return role;
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }

//   isUser(): boolean {
//     return this.getUserRole() === 'User';
//   }

//   isAdmin(): boolean {
//     return this.getUserRole() === 'Admin';
//   }
// }
