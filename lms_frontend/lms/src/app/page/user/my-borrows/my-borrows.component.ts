import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BorrowService } from '../../../borrow.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-borrows',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './my-borrows.component.html',
  styleUrl: './my-borrows.component.css'
})
export class MyBorrowsComponent {

  message = '';
  error = '';

  constructor(
    private fb: FormBuilder,
    private borrows: BorrowService,
    private route: Router
  ) {}


  borrowForm = this.fb.group({
    bookId: [null, [Validators.required, Validators.min(1)]],
    borrowerEmail: ['', [Validators.required, Validators.email]],
  });

  borrowBook() {
    if (this.borrowForm.invalid) {
      this.error = 'Please fill all required fields correctly.';
      return;
    }

    // ✅ THIS WILL NOW SHOW THE REAL VALUE (NOT 0)
    const formData = this.borrowForm.value;
    console.log('Form data being sent:', formData);

    this.borrows.borrowBook(formData).subscribe({
      next: () => {
        this.message = 'Book borrowed successfully.';
        this.error = '';

        // reset correctly
        this.borrowForm.reset({
          bookId: null,
          borrowerEmail: ''
        });
      },
      error: (err) => {
        console.log('Backend error:', err);
        this.error = err?.error ?? 'An error occurred while borrowing the book.';
      }
    });
  }
}
