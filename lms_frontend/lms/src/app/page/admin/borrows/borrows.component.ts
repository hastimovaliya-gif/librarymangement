import { Component } from '@angular/core';
import { BorrowService } from '../../../borrow.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Borrow } from '../../../shared/model/borrow';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-borrows',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './borrows.component.html',
  styleUrl: './borrows.component.css'
})
export class BorrowsComponent {

  id: any='';
  borrows: Borrow[] = [];
  constructor(public borrowservice: BorrowService , public route:Router , public router:ActivatedRoute){}


  ngOnInit():void{
    this.router.queryParams.subscribe(p=>{
      this.id = p['bookId'];
    })
  }

  getdata(){
  this.borrowservice.getAllBorrows(this.id).subscribe((data: Borrow[])=>{
    this.borrows = data;
  });

  }



}
