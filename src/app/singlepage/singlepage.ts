import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../api';

@Component({
  selector: 'app-singlepage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css',
})
export class Singlepage {

  singledata: any = {};
  productId: string | null = null;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productId = this.route.snapshot.paramMap.get('id');

    console.log('ID =', this.productId);

    if (this.productId) {
      this.api.getSingleProduct(this.productId).subscribe({
        next: (res: any) => {
          console.log('API Response:', res);
          this.singledata = res;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('API Error:', err);
        }
      });
    }
  }
}