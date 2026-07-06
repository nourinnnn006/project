import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-productcards',
  standalone: true,
  templateUrl: './productcards.html',
  styleUrl: './productcards.css',
  imports: [RouterLink]
})
export class Productcards {
  @Input() product: any;
}
