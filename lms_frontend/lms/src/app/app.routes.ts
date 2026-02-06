import { Routes } from '@angular/router';
import { LoginComponent } from './page/login/login.component';
import { RegisterComponent } from './page/register/register.component';
import { BookComponent } from './page/user/book/book.component';
import { MyBorrowsComponent } from './page/user/my-borrows/my-borrows.component';
import { BooksComponent } from './page/admin/books/books.component';
import path from 'path';
import { BorrowsComponent } from './page/admin/borrows/borrows.component';
import { ReturnComponent } from './page/user/return/return.component';
import { DashboardComponent } from './page/dashboard/dashboard.component';
import { UpdateComponent } from './page/admin/update/update.component';
import { DeleteComponent } from './page/admin/delete/delete.component';
import { BooklistComponent } from './page/admin/booklist/booklist.component';
import { AuthGuard } from './guards/auth.guard';
import { TestingComponent } from './testing/testing.component';
import { RolesGuard } from './guards/roles.guard';
import { ProfileComponent } from './page/user/profile/profile.component';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { 
    path: 'profile',
    component: ProfileComponent,
    canActivate: [AuthGuard]
  },

  { 
    path: 'books',
    component: BookComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['user'] }
  },

  { 
    path: 'my-borrows',
    component: MyBorrowsComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['user'] }
  },

  { 
    path: 'return/:borrowRecordId',
    component: ReturnComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['user'] }
  },

  { 
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['user'] }
  },

  { 
    path: 'admin/booklist',
    component: BooklistComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['admin'] }
  },

  { 
    path: 'admin/books',
    component: BooksComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['admin'] }
  },

  { 
    path: 'admin/borrows',
    component: BorrowsComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['admin'] }
  },

  { 
    path: 'admin/update_book',
    component: UpdateComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['admin'] }
  },

  { 
    path: 'admin/delete_books',
    component: DeleteComponent,
    canActivate: [AuthGuard, RolesGuard],
    data: { role: ['admin'] }
  },

  { path: 'test', component: TestingComponent },

  { path: '**', component: RegisterComponent }
];
