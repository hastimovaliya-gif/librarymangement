import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BorrowService } from '../../borrow.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent  {

  borrows: any[] = [];
  error = '';

  constructor(private borrowService: BorrowService , private route:Router) {}

  ngOnInit() {
    this.loadBorrows();
  }

  loadBorrows() {
    this.borrowService.getMyBorrows().subscribe({
      next: data => this.borrows = data,
      error: () => this.error = 'Failed to load data'
    });
  }

  // returnBook(id: number) {
  //   if (!confirm('Return this book?')) return;

  //   this.borrowService.returnBook(id).subscribe({
  //     next: () => this.loadBorrows(),
  //     error: () => alert('Return failed')
  //   });
  // }

  returnBook(borrowId: number) {
  this.route.navigate(['/return', borrowId]);
}

}
