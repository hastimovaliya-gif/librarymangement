import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Borrow } from './shared/model/borrow';


@Injectable({
  providedIn: 'root'
})
export class BorrowService {
apiurl='http://localhost:5100/api/Borrow';

  constructor(private http:HttpClient){}

  //borrow a book
  borrowBook(borrowData:Borrow){
    return this.http.post(this.apiurl, borrowData);
  }

  //return a book

  returnBook(id:number){
    
     return this.http.put(`${this.apiurl}/return/${id}` ,null);
  }

  //borrow record by id

  getBorrowById(borrowId:number){
    return this.http.get<Borrow>(`${this.apiurl}/${borrowId}`);
  }

  //get all borrow records of book

  getAllBorrows(bookId:number){
    return this.http.get<Borrow[]>(`${this.apiurl}/book/${bookId}`);
    
  }
  

  getMyBorrows(){
    return this.http.get<Borrow[]>(`${this.apiurl}/my`);
  }


}
