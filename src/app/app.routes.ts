import { Routes } from '@angular/router';
import { Email } from './email/email';
import { Mobile } from './mobile/mobile';

export const routes: Routes = [
  { path: '', component: Email },
  { path: 'mobile', component: Mobile },
];
