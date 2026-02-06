import { Component } from '@angular/core';
import { BookService } from '../../../book.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Book } from '../../../shared/model/book';

@Component({
  selector: 'app-booklist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booklist.component.html',
  styleUrl: './booklist.component.css'
})
export class BooklistComponent {
  
  books: Book[] = [];
  constructor(public bookservice:BookService , public route:Router) {}

  ngOnInit():void {
    this.bookservice.getAll().subscribe((data: Book[]) => {
      this.books= data;
    })
  }

  editBook(bookId:number|null)
  {
      this.route.navigate(['/admin/update_book'], {queryParams:{id:bookId}});
  }

  deleteBook(bookId:number|null)
  {

    
    this.bookservice.delete(bookId!).subscribe({
      next: (data) =>{
        alert('Book deleted successfully');
        this.ngOnInit();
      },
      error: (err) =>{
        alert('Error deleting book: ' + (err?.error || 'Unknown error'));
      }
    })  
  }


   viewbook(bookId:number|null)
   {
     this.route.navigate(['admin/borrows'], { queryParams: { bookId: bookId } });
   }


}
