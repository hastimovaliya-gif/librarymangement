import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from './shared/model/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor(private http: HttpClient) { }

  private apiUrl = 'http://localhost:5100/api/Book';

  getAll()
  {
      return this.http.get<Book[]>(this.apiUrl);
  }

  getById(bookId: number)
  {
    return this.http.get<Book>(`${this.apiUrl}/${bookId}`); 
  }

  add(fromData: FormData)
  {
    return this.http.post<Book>(`${this.apiUrl}/create`, fromData);
  }

  // update(book: Book )
  // {
  //   return this.http.put<Book>(`${this.apiUrl}/${book.bookId}`, book);
  // }

  update(formData: FormData)
  {
    return this.http.put<Book>(`${this.apiUrl}`, formData);
  }

  delete(bookId: number)
  {
     return this.http.delete(`${this.apiUrl}/${bookId}`);
  }


  
}