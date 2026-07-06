import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {

  constructor(private http: HttpClient) {}

  // Get all cars
  getAllProducts() {
    return this.http.get(
      'https://6a4a9d0dedfa6a2b5fd806b9.mockapi.io/collection'
    );
  }

  // Get a single car by ID
  getSingleProduct(id: string) {
    return this.http.get(
      `https://6a4a9d0dedfa6a2b5fd806b9.mockapi.io/collection/${id}`
    );
  }
}
