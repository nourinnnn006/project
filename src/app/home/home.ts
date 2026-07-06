import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { Footer } from "../footer/footer";
import { Carousel } from "../carousel/carousel";

@Component({
  selector: 'app-home',
  imports: [ Carousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
