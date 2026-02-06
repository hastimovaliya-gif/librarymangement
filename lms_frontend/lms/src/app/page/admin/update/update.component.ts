import { Component, OnInit } from '@angular/core';
import { Book } from '../../../shared/model/book';
import { BookService } from '../../../book.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { error } from 'console';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update',
  standalone: true,
  imports: [FormsModule , CommonModule],
  templateUrl: './update.component.html',
  styleUrl: './update.component.css'
})
export class UpdateComponent implements OnInit {
book!: Book;
selectedFile: File | null = null;
id: number|null = null;
constructor(private bookService: BookService , public route:ActivatedRoute ,public Route:Router){}


ngOnInit(): void {
   const idparam = this.route.snapshot.queryParamMap.get('id');  
   this.id = Number(idparam);

   if(!this.id) {
      alert('invalid Book Id');
      this.Route.navigate(['/admin/booklist']);
      return;  
   }

   this.bookService.getById(this.id).subscribe(book=>{
    this.book = book;
   });
}

onFileSelected(event:any)
{
  if(event.target.files.length > 0)
  {
    this.selectedFile = event.target.files[0];
  }
}
updateBook()
{
  const formData = new FormData();
  formData.append('bookId', (this.book.bookId || 0).toString());
  formData.append('title', this.book.title);
  formData.append('author', this.book.author);
  formData.append('availableCopies',(this.book.totalCopies || 0).toString());
  formData.append('totalCopies', (this.book.totalCopies || 0).toString());

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }


  this.bookService.update(formData).subscribe({
    next: () => {
      alert('Book updated successfully');
      this.Route.navigate(['/admin/booklist']);
    },
    error: (err) => {
      alert('Error updating book: ' + (err?.error || 'Unknown error'));
      
    }
  });


}



}
