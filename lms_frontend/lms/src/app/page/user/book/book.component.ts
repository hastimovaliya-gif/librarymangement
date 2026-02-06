import { Component ,NgModule,OnInit,PLATFORM_ID } from '@angular/core';
import { debounceTime, distinctUntilChanged, map, Observable , OperatorFunction} from  'rxjs';
import { Route, Router } from '@angular/router';
import { BookService } from '../../../book.service';
import { Book } from '../../../shared/model/book';
import { CommonModule , isPlatformBrowser } from '@angular/common';
import { BorrowService } from '../../../borrow.service';
import { Borrow } from '../../../shared/model/borrow';
import { AuthService } from '../../../auth.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { routes } from '../../../app.routes';
@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule , NgbModule,FormsModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent implements OnInit {

 
  books: Book[] = [];
  borrows: any[] = [];
  error = '';
  books_set = new Set<number>();
  filteredBooks: Book[] = [];
  searchText='';
  constructor(public bookService: BookService , route:Router , public borrowservice:BorrowService , public authService: AuthService ){}

  ngOnInit(): void {
    //console.log('Fetching books...');
      this.bookService.getAll().subscribe((data: Book[]) => {
      this.books = data;
      this.filteredBooks = data;
      //if(isPlatformBrowser(PLATFORM_ID)) console.table(this.books); 
      this.loadBorrows();

      
       
    });
  }


  //load all book that take by user



     loadBorrows() {
      this.borrowservice.getMyBorrows().subscribe({
      next: data => {
        for(let borrow of data)
        {
          if(borrow.returnDate == null && borrow.bookId != null)
          {
            this.books_set.add(borrow.bookId);
          }
        }
      },
      error: () => this.error = 'Failed to load data'
    });
  }

  //seaqrch logic 
  search: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term =>
        term.length < 2
          ? []
          : this.books
              .map(b => b.title)
              .filter(title =>
                title.toLowerCase().includes(term.toLowerCase())
              )
              .slice(0, 5)
      )
    );

  // Filter books list
  filterBooks() {
    if (!this.searchText) {
      this.filteredBooks = this.books;
      return;
    }

    this.filteredBooks = this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }


  

  //borrow logic of book
  borrowBook(book: Book)
    {
         const email = this.authService.getEmail();
         book.isAvailable = false;
         if(!email)
         {
            alert('Please login to borrow a book');
            return;
         }
        
        const borrowData: Borrow = {
          bookId: book.bookId!,
          borrowerEmail: email,
          // You can replace this with actual user data
        };
        this.borrowservice.borrowBook(borrowData).subscribe({
          next: () =>{
            alert('Book borrowed successfully');
            book.isAvailable = false;
          },
          error: (err) =>{
            alert('Error borrowing book: ' + (err?.error || 'Unknown error'));
          }

        })


    }



    
     
    

}
