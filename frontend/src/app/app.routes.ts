import { Routes } from '@angular/router';
import { CasePageComponent } from './components/case-page/case-page.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'VUK - Marketing & Propaganda' },
  { path: 'trabalhos/:slug', component: CasePageComponent },
  { path: '**', redirectTo: '' },
];
