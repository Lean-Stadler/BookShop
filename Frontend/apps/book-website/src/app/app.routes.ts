import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { BooksComponent } from './books.component';
import { DonateComponent } from './donate.component';
import { ImprintComponent } from './imprint.component';
import { AuthorComponent } from './author.component';
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomeComponent,
    title: 'BookShop',
  },
  {
    path: 'buecher',
    component: BooksComponent,
    title: 'Bücher | BookShop',
  },
  {
    path: 'unterstuetzen',
    component: DonateComponent,
    title: 'Unterstützen | BookShop',
  },

  {
    path: 'impressum',
    component: ImprintComponent,
    title: 'Impressum | BookShop',
  },
  {
    path: 'autor',
    component: AuthorComponent,
    title: 'Autor | BookShop'
  },
  { path: '**', redirectTo: '' },
];
