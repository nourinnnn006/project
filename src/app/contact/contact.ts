import { Component } from '@angular/core';
import{ RouterOutlet } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { Footer } from "../footer/footer";
import { Carousel } from "../carousel/carousel";
import { Forms } from "../forms/forms";

@Component({
  selector: 'app-contact',
  imports: [Carousel, Forms],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {}
