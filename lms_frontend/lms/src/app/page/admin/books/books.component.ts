import { Component } from '@angular/core';
import { BookService } from '../../../book.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../../shared/model/book';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './books.component.html',
  styleUrl: './books.component.css'
})
export class BooksComponent {

  
  selected_file: File | null = null;
  errormessage: string = '';
  message:string='';

  constructor(private fb:FormBuilder,public bookservice:BookService , public route: ActivatedRoute , public router:Router){}
   
  onFileChange(event:any)
  {
    if(event.target.files.length > 0)
    {
      this.selected_file = event.target.files[0];
    }
  }
  addBook(book:Book)
  {

      const formdata = new FormData();
      formdata.append('Title' , book.title);
      formdata.append('Author' , book.author);
      formdata.append('ISBN' , book.isbn);
      formdata.append('TotalCopies', (book.totalCopies || 0).toString());
      formdata.append('AvailableCopies', (book.availableCopies || 0).toString());
      if(this.selected_file) formdata.append('Image' , this.selected_file);


      this.bookservice.add(formdata).subscribe({
        next: (data) =>{
          alert('Book added successfully');
          this.router.navigate(['/admin/books']);
        },
        error: (err) =>{
          alert('Error adding book: ' + (err?.error || 'Unknown error'));
        }
      })
  }


  
}
