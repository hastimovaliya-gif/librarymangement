import { Component } from '@angular/core';
import { BorrowService } from '../../../borrow.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-return',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './return.component.html',
})
export class ReturnComponent {

  message = '';
  error = '';

  returnForm = this.fb.nonNullable.group({
    borrowRecordId: [0, Validators.required],
  });

  constructor(
    private borrowService: BorrowService,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    const borrowId = Number(this.route.snapshot.paramMap.get('borrowRecordId'));

    if (!borrowId) {
      this.error = 'Invalid Borrow Record';
      return;
    }

    // ✅ Auto-fill form
    this.returnForm.patchValue({
      borrowRecordId: borrowId
    });

    // Optional: auto-submit
    // this.returnBook();
  }

  returnBook() {
    const borrowRecordId = this.returnForm.getRawValue().borrowRecordId;
     console.log(borrowRecordId);
    this.borrowService.returnBook(borrowRecordId).subscribe({
      next: () => {
        this.message = 'Book returned successfully';
        this.error = '';
        this.router.navigate(['/dashboard']);

  
      },
      error: (err) => {
        this.error = err.error || 'Failed to return book';
      }
    });
  }
}
