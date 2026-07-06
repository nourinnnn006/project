import { Component, ChangeDetectorRef } from '@angular/core';
import { Api } from '../api';
import { Productcards } from '../productcards/productcards';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [Productcards],
  templateUrl: './brands.html',
  styleUrl: './brands.css'
})
export class Brands {

  products: any[] = [];

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.api.getAllProducts().subscribe({
      next: (res: any) => {
        this.products = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}

