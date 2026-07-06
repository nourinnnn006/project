import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About} from './about/about';
import { Brands } from './brands/brands';
import { Contact } from './contact/contact';
import { Singlepage } from './singlepage/singlepage';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'about',
    component: About
  },

  {
    path: 'products',
    component: Brands
  },

  {
    path: 'contact',
    component: Contact
  },
  { 
    path: 'singlepage/:id', 
    component: Singlepage
  }

];
