import { Routes } from '@angular/router';
import { BuyPlanComponent } from './buy-plan/buy-plan.component';

export const routes: Routes = [
  { path: '', redirectTo: '/buy-plan', pathMatch: 'full' },
  { path: 'buy-plan', component: BuyPlanComponent }
];